from enum import Enum

class InteriorStyle(str, Enum):
    """Enum pour les styles d'intérieur disponibles"""
    MODERN = "modern"
    SCANDINAVIAN = "scandinavian"
    INDUSTRIAL = "industrial"
    ZEN = "zen"
    LUXURY = "luxury"
    PLAN = "plan"  # Style spécial pour les plans 2D

# Configuration des différents styles d'intérieur
STYLE_PRESETS = {
    InteriorStyle.MODERN.value: {
        "name": "Moderne",
        "prompt": "interior design, modern, contemporary, clean lines, minimalist, sleek, neutral colors, high quality furniture, 8k",
        "negative_prompt": "clutter, messy, antique, rustic, chaotic, dirty",
        "strength": 0.35
    },
    InteriorStyle.SCANDINAVIAN.value: {
        "name": "Scandinave",
        "prompt": "scandinavian style, hygge, cozy, light wood, white walls, soft textures, natural light, airy, minimalist, 8k",
        "negative_prompt": "dark, heavy, industrial, clutter, messy, neon",
        "strength": 0.35
    },
    InteriorStyle.INDUSTRIAL.value: {
        "name": "Industriel",
        "prompt": "industrial loft style, exposed brick, concrete, metal accents, leather furniture, raw materials, dramatic lighting, 8k",
        "negative_prompt": "cute, pastel, floral, clutter, messy",
        "strength": 0.35
    },
    InteriorStyle.ZEN.value: {
        "name": "Zen / Japonais",
        "prompt": "japanese wabi sabi, zen interior, wood, stone, plants, peaceful, earthy tones, low furniture, natural materials, 8k",
        "negative_prompt": "plastic, bright colors, tech, clutter, messy",
        "strength": 0.35
    },
    InteriorStyle.LUXURY.value: {
        "name": "Luxe",
        "prompt": "luxury interior design, marble, gold accents, velvet, expensive, hotel lobby style, cinematic lighting, 8k, masterpiece",
        "negative_prompt": "cheap, rustic, dirty, clutter, messy",
        "strength": 0.40
    }
}
