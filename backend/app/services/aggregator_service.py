import json
import os
import asyncio
from typing import Dict, Any, List, Optional
from app.services.ibge_service import get_state_geo_info, fetch_ibge_states
from app.services.inpe_service import fetch_inpe_active_fires, get_baseline_deforestation
from app.services.climate_service import fetch_realtime_climate, get_baseline_climate
from app.core.cache import api_cache

STATIC_DIR = os.path.join(os.path.dirname(__file__), "..", "static_data")

# Carregar bases estáticas
def load_json(filename: str) -> Dict[str, Any]:
    path = os.path.join(STATIC_DIR, filename)
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}

REFORESTATION_DATA = load_json("reforestation_plants.json")
DESERTIFICATION_DATA = load_json("desertification_zones.json")
BIOMES_DATA = load_json("biomes_reference.json")

def localize_data(obj: Any, lang: str = "pt") -> Any:
    """Resolve recursivamente objetos {"pt": ..., "en": ...} para o idioma solicitado."""
    if isinstance(obj, dict):
        if "pt" in obj and "en" in obj and len(obj) <= 3:
            return obj.get(lang, obj["pt"])
        return {k: localize_data(v, lang) for k, v in obj.items()}
    if isinstance(obj, list):
        return [localize_data(item, lang) for item in obj]
    return obj

def get_base_state_data(code: str, lang: str = "pt") -> Optional[Dict[str, Any]]:
    """Gera instantaneamente a estrutura de dados base do estado a partir do banco local."""
    lang = "en" if lang.lower().startswith("en") else "pt"
    code = code.upper()
    geo_info = get_state_geo_info(code)
    biomes_info = BIOMES_DATA.get(code)
    if not biomes_info:
        return None

    desert_info = DESERTIFICATION_DATA.get(code, {})
    reforest_info = REFORESTATION_DATA.get(code, {})
    climate_info = get_baseline_climate(code)
    deforest_info = get_baseline_deforestation(code)

    base = {
        "id": code,
        "name": biomes_info["name"],
        "code": code,
        "region": geo_info["region"],
        "capital": geo_info["capital"],
        "areaKm2": geo_info["areaKm2"],
        "coordinates": {"lat": geo_info["lat"], "lon": geo_info["lon"]},
        "primaryBiome": biomes_info["primaryBiome"],
        "biomes": biomes_info["biomes"],
        "climate": climate_info,
        "desertification": {
            "level": desert_info.get("level", {"pt": "Baixo", "en": "Low"}),
            "score": desert_info.get("score", 20),
            "affectedArea": desert_info.get("affectedArea", "< 5%"),
            "causes": desert_info.get("causes", []),
            "riskSummary": desert_info.get("riskSummary", {"pt": "Sem vulnerabilidade crítica.", "en": "No critical vulnerability."}),
            "source": "PAN-Brasil (MMA) / Lapis-UFAL"
        },
        "deforestation": deforest_info,
        "reforestation": {
            "priorityLevel": reforest_info.get("priorityLevel", {"pt": "Média", "en": "Medium"}),
            "recommendedPlants": reforest_info.get("recommendedPlants", []),
            "ecologicalGuidelines": reforest_info.get("ecologicalGuidelines", []),
            "source": "Embrapa Florestas / Flora e Funga do Brasil"
        }
    }
    return localize_data(base, lang)

async def get_aggregated_state_data(state_code: str, lang: str = "pt") -> Optional[Dict[str, Any]]:
    """
    Agrega de forma assíncrona dados ao vivo (INPE Queimadas + Open-Meteo Clima) para o estado selecionado.
    """
    lang = "en" if lang.lower().startswith("en") else "pt"
    code = state_code.upper()
    base = get_base_state_data(code, lang=lang)
    if not base:
        return None

    # Chamadas concorrentes apenas para o estado em foco
    try:
        inpe_task = fetch_inpe_active_fires(code)
        climate_task = fetch_realtime_climate(code)
        inpe_data, climate_data = await asyncio.gather(inpe_task, climate_task)
        if inpe_data:
            base["deforestation"] = localize_data(inpe_data, lang)
        if climate_data:
            base["climate"] = localize_data(climate_data, lang)
    except Exception:
        pass

    return base

async def get_all_aggregated_states(lang: str = "pt") -> Dict[str, Any]:
    """
    Retorna o dicionário completo de todos os 27 estados instantaneamente (< 10ms).
    """
    lang = "en" if lang.lower().startswith("en") else "pt"
    all_data = {}
    for code in BIOMES_DATA.keys():
        st = get_base_state_data(code, lang=lang)
        if st:
            all_data[st["code"]] = st
    return all_data

