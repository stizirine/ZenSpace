import os
import httpx
from dotenv import load_dotenv
from app.styles import STYLE_PRESETS, InteriorStyle

# Charge les variables d'environnement depuis le fichier .env
load_dotenv()

API_HOST = "https://api.stability.ai"
API_KEY = os.getenv("STABILITY_API_KEY")
ENGINE_ID = os.getenv("AI_ENGINE_ID", "stable-diffusion-xl-1024-v1-0")

async def generate_design_proposal(image_buffer, style: InteriorStyle=InteriorStyle.MODERN):
    """
    Envoie l'image à Stability AI pour une transformation 'Image-to-Image'.
    
    Args:
        image_buffer: L'image source (BytesIO).
        style (str): "design" pour le rendu intérieur, "plan" pour le plan 2D.
        
    Returns:
        str: L'image générée encodée en Base64.
    """
    if not API_KEY:
        raise ValueError("La clé API Stability AI est manquante dans le fichier .env")

    # 1. Gestion du mode "Plan" (cas particulier)
    if style == InteriorStyle.PLAN.value:
        prompt = "architectural blueprint, floor plan, top down view, technical drawing, schematic, black and white, clear lines"
        negative_prompt = "photorealistic, colors, 3d, perspective, shadows, texture"
        strength = 0.45
    
    # 2. Gestion des Styles Déco (via le dictionnaire)
    elif style in STYLE_PRESETS:
        preset = STYLE_PRESETS[style]
        prompt = preset["prompt"]
        negative_prompt = preset["negative_prompt"]
        strength = preset["strength"]
    
    # 3. Fallback (Sécurité)
    else:
        preset = STYLE_PRESETS[InteriorStyle.MODERN.value]
        prompt = preset["prompt"]
        negative_prompt = preset["negative_prompt"]
        strength = preset["strength"]

    # --- Préparation de la requête ---

    # Fichier image
    files = {
        "init_image": image_buffer
    }
    
    # Paramètres de génération
    data = {
        "init_image_mode": "IMAGE_STRENGTH",
        "image_strength": strength,
        "steps": 30,           # Suffisant pour SDXL
        "cfg_scale": 7,        # À quel point l'IA respecte le prompt
        "samples": 1,
        "text_prompts[0][text]": prompt,
        "text_prompts[0][weight]": 1,
        "text_prompts[1][text]": negative_prompt,
        "text_prompts[1][weight]": -1,
    }

    # --- Appel API Asynchrone ---
    async with httpx.AsyncClient() as client:
        response = await client.post(
            f"{API_HOST}/v1/generation/{ENGINE_ID}/image-to-image",
            headers={
                "Authorization": f"Bearer {API_KEY}",
                "Accept": "application/json"
            },
            files=files,
            data=data,
            timeout=60.0 # Timeout long car la génération d'image prend du temps
        )

    # Gestion des erreurs
    if response.status_code != 200:
        error_msg = f"Erreur API Stability AI ({response.status_code}): {response.text}"
        print(error_msg) # Log serveur
        raise Exception(error_msg)

    # Extraction du résultat
    payload = response.json()
    
    # L'API renvoie une liste d'artefacts, on prend le premier
    return payload["artifacts"][0]["base64"]
