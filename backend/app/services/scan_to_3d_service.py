import json
import os
import re
import uuid
import base64
import logging
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional

import httpx

from backend.app.config import FAL_KEY, GEMINI_API_KEY, ROOT_DIR

logger = logging.getLogger(__name__)

CUSTOM_ASSETS_DIR = Path(ROOT_DIR) / "frontend" / "public" / "assets" / "custom"
MANIFEST_PATH = CUSTOM_ASSETS_DIR / "custom_assets.json"

CATEGORY_FALLBACK_GLB: Dict[str, str] = {
    "sofas & armchairs": "/assets/sofa_khronos.glb",
    "chairs": "/assets/armchair_wood.glb",
    "tables & desks": "/assets/coffee_table_art.glb",
    "beds": "/assets/bed_modern.glb",
    "lighting": "/assets/floor_lamp_brass.glb",
    "decor": "/assets/olive_plant.glb",
    "bookcases & shelving units": "/assets/shelf_wood.glb",
    "cabinets & cupboards": "/assets/tv_console_oak.glb",
}


def _ensure_dirs() -> None:
    CUSTOM_ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    if not MANIFEST_PATH.exists():
        MANIFEST_PATH.write_text("[]", encoding="utf-8")


def list_custom_assets() -> List[Dict[str, Any]]:
    _ensure_dirs()
    try:
        data = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except Exception as exc:
        logger.warning("Failed to read custom assets manifest: %s", exc)
        return []


def _save_manifest(items: List[Dict[str, Any]]) -> None:
    _ensure_dirs()
    MANIFEST_PATH.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")


def delete_custom_asset(asset_id: str) -> bool:
    items = list_custom_assets()
    remaining = [it for it in items if it.get("id") != asset_id]
    if len(remaining) == len(items):
        return False
    _save_manifest(remaining)
    return True


async def _analyze_furniture_image_gemini(
    image_bytes: bytes,
    mime_type: str,
    name_hint: Optional[str] = None,
) -> Dict[str, Any]:
    """Extract furniture metadata, dimensions (mm), and color using Gemini Vision."""
    fallback = {
        "name": name_hint or "قطعة أثاث ممسوحة بالذكاء",
        "category": "sofas & armchairs",
        "dimensions": {"width": 1800, "height": 820, "depth": 900},
        "color": "#C8B29B",
        "price": 2450,
        "style": "مودرن معاصر",
    }

    api_key = GEMINI_API_KEY or os.getenv("GEMINI_API_KEY", "")
    if not api_key:
        return fallback

    try:
        from google import genai
        from google.genai import types

        client = genai.Client(api_key=api_key)
        prompt = (
            "You are an architectural furniture cataloger. Analyze this furniture photo or interior piece. "
            "Return ONLY valid JSON with keys: "
            '{"name_ar": string, "category": one of ["sofas & armchairs","chairs","tables & desks","beds","lighting","decor","bookcases & shelving units","cabinets & cupboards"], '
            '"width_mm": int, "height_mm": int, "depth_mm": int, "color_hex": "#RRGGBB", "price_sar": int, "style_ar": string}. '
            f"User hint: {name_hint or 'none'}."
        )
        resp = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=[
                types.Part.from_bytes(data=image_bytes, mime_type=mime_type or "image/jpeg"),
                prompt,
            ],
        )
        raw_text = (resp.text or "").strip()
        match = re.search(r"\{[\s\S]*\}", raw_text)
        if not match:
            return fallback
        parsed = json.loads(match.group(0))
        cat = str(parsed.get("category") or "sofas & armchairs").lower()
        if cat not in CATEGORY_FALLBACK_GLB:
            cat = "sofas & armchairs"
        return {
            "name": str(parsed.get("name_ar") or fallback["name"]),
            "category": cat,
            "dimensions": {
                "width": max(200, min(4500, int(parsed.get("width_mm") or 1600))),
                "height": max(150, min(3000, int(parsed.get("height_mm") or 800))),
                "depth": max(200, min(3500, int(parsed.get("depth_mm") or 850))),
            },
            "color": str(parsed.get("color_hex") or "#C8B29B"),
            "price": max(100, int(parsed.get("price_sar") or 1950)),
            "style": str(parsed.get("style_ar") or "مودرن فاخر"),
        }
    except Exception as exc:
        logger.warning("Gemini Vision scan-to-3d metadata fallback: %s", exc)
        return fallback


async def _generate_glb_via_fal(image_data_url: str, target_glb_path: Path) -> bool:
    """Attempt real Image-to-3D .glb synthesis via Fal.ai TripoSR when FAL_KEY is configured."""
    fal_key = FAL_KEY or os.getenv("FAL_KEY", "")
    if not fal_key:
        return False

    try:
        headers = {
            "Authorization": f"Key {fal_key}",
            "Content-Type": "application/json",
        }
        async with httpx.AsyncClient(timeout=120.0) as client:
            resp = await client.post(
                "https://fal.run/fal-ai/triposr",
                headers=headers,
                json={"image_url": image_data_url, "output_format": "glb"},
            )
            if resp.status_code != 200:
                logger.warning("Fal TripoSR status %s: %s", resp.status_code, resp.text[:200])
                return False
            data = resp.json()
            mesh_url = (data.get("model_mesh") or {}).get("url") or data.get("glb_url")
            if not mesh_url:
                return False
            dl = await client.get(mesh_url)
            if dl.status_code == 200 and dl.content:
                target_glb_path.write_bytes(dl.content)
                return True
    except Exception as exc:
        logger.warning("Fal TripoSR generation failed: %s", exc)
    return False


async def scan_image_to_3d(
    image_bytes: bytes,
    mime_type: str = "image/jpeg",
    name_hint: Optional[str] = None,
    price_override: Optional[int] = None,
) -> Dict[str, Any]:
    """Convert a camera photo or furniture design image into a cataloged 3D Studio asset."""
    _ensure_dirs()
    asset_id = f"scan_{uuid.uuid4().hex[:10]}"

    ext = "png" if "png" in (mime_type or "").lower() else "jpg"
    thumb_filename = f"{asset_id}.{ext}"
    thumb_path = CUSTOM_ASSETS_DIR / thumb_filename
    thumb_path.write_bytes(image_bytes)
    thumbnail_url = f"/assets/custom/{thumb_filename}"

    meta = await _analyze_furniture_image_gemini(image_bytes, mime_type, name_hint=name_hint)
    if price_override and price_override > 0:
        meta["price"] = price_override

    b64_img = base64.b64encode(image_bytes).decode("utf-8")
    data_url = f"data:{mime_type or 'image/jpeg'};base64,{b64_img}"

    glb_filename = f"{asset_id}.glb"
    glb_path = CUSTOM_ASSETS_DIR / glb_filename
    generated_real_mesh = await _generate_glb_via_fal(data_url, glb_path)

    if generated_real_mesh:
        model_url = f"/assets/custom/{glb_filename}"
        pipeline_mode = "fal_triposr_3d"
    else:
        model_url = CATEGORY_FALLBACK_GLB.get(meta["category"], "/assets/armchair_wood.glb")
        pipeline_mode = "vision_calibrated_proxy"

    asset_record: Dict[str, Any] = {
        "id": asset_id,
        "name": meta["name"],
        "brand": "مكتبة المصمم (Scan-to-3D)",
        "category": meta["category"],
        "dimensions": meta["dimensions"],
        "color": meta["color"],
        "price": meta["price"],
        "currency": "SAR",
        "style": meta["style"],
        "model_url": model_url,
        "modelUrl": model_url,
        "thumbnail_url": thumbnail_url,
        "thumbnailUrl": thumbnail_url,
        "pipeline_mode": pipeline_mode,
        "is_custom": True,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }

    items = list_custom_assets()
    items.insert(0, asset_record)
    _save_manifest(items)
    return asset_record


def import_custom_glb(
    file_bytes: bytes,
    original_filename: str,
    name: Optional[str] = None,
    category: str = "sofas & armchairs",
    price: int = 1500,
    width_mm: int = 1200,
    height_mm: int = 800,
    depth_mm: int = 800,
) -> Dict[str, Any]:
    """Save an imported .glb/.gltf model directly into the designer's custom 3D library."""
    _ensure_dirs()
    asset_id = f"custom_{uuid.uuid4().hex[:10]}"
    safe_ext = ".gltf" if original_filename.lower().endswith(".gltf") else ".glb"
    glb_filename = f"{asset_id}{safe_ext}"
    (CUSTOM_ASSETS_DIR / glb_filename).write_bytes(file_bytes)

    clean_name = (name or Path(original_filename).stem or "نموذج مخصص").strip()
    asset_record: Dict[str, Any] = {
        "id": asset_id,
        "name": clean_name,
        "brand": "نموذج مستورد (Custom 3D)",
        "category": category,
        "dimensions": {
            "width": max(100, width_mm),
            "height": max(100, height_mm),
            "depth": max(100, depth_mm),
        },
        "price": max(0, price),
        "currency": "SAR",
        "model_url": f"/assets/custom/{glb_filename}",
        "modelUrl": f"/assets/custom/{glb_filename}",
        "thumbnail_url": "",
        "thumbnailUrl": "",
        "pipeline_mode": "imported_glb",
        "is_custom": True,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }

    items = list_custom_assets()
    items.insert(0, asset_record)
    _save_manifest(items)
    return asset_record
