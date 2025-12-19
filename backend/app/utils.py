import base64
from io import BytesIO
from PIL import Image

# Liste officielle des résolutions supportées par SDXL v1.0
SDXL_ALLOWED_DIMENSIONS = [
    (1024, 1024), # 1:1 Square
    (1152, 896),  # Landscape
    (896, 1152),  # Portrait (Proche de votre cas 683x1024)
    (1216, 832),
    (832, 1216),
    (1344, 768),
    (768, 1344),
    (1536, 640),
    (640, 1536)
]

def find_closest_allowed_dimension(width: int, height: int) -> tuple[int, int]:
    """
    Trouve la résolution SDXL supportée la plus proche du ratio de l'image originale.
    """
    target_ratio = width / height
    
    # On cherche la résolution qui a le ratio (w/h) le plus proche de notre image
    best_dimension = min(
        SDXL_ALLOWED_DIMENSIONS, 
        key=lambda dim: abs((dim[0] / dim[1]) - target_ratio)
    )
    
    return best_dimension

def process_image_for_api(image_bytes: bytes) -> tuple[BytesIO, tuple]:
    """
    1. Ouvre l'image.
    2. Trouve la résolution SDXL valide la plus proche.
    3. Redimensionne l'image (Resize) pour correspondre exactement.
    4. Retourne l'objet BytesIO prêt à être envoyé.
    """
    image = Image.open(BytesIO(image_bytes))
    
    # Conversion en RGB si nécessaire
    if image.mode in ("RGBA", "P"):
        image = image.convert("RGB")

    original_size = image.size
    
    # Calcul de la nouvelle taille stricte
    new_width, new_height = find_closest_allowed_dimension(image.width, image.height)
    
    # Redimensionnement haute qualité (LANCZOS)
    # Note: On force la taille, ce qui peut légèrement étirer l'image si le ratio n'est pas parfait,
    # mais c'est obligatoire pour SDXL. L'algorithme de choix minimise cet étirement.
    image = image.resize((new_width, new_height), Image.Resampling.LANCZOS)
    
    print(f"Redimensionnement SDXL : {original_size} -> {(new_width, new_height)}")

    # Sauvegarde dans un buffer
    buffered = BytesIO()
    image.save(buffered, format="JPEG", quality=95)
    buffered.seek(0)
    
    return buffered, (new_width, new_height)
