from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.utils import process_image_for_api
from app.services import generate_design_proposal
from fastapi import Form
from app.styles import InteriorStyle

app = FastAPI(title="ZenSpace API")

origins = [
    "http://localhost:3000", 
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3001",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "ZenSpace AI Engine Ready"}

@app.post("/optimize")
async def optimize_space(file: UploadFile = File(...), style: InteriorStyle = InteriorStyle.MODERN):
    # 1. Validation basique
    if file.content_type not in ["image/jpeg", "image/png", "image/webp"]:
        raise HTTPException(status_code=400, detail="Format invalide")

    try:
        # 2. Lecture brute
        raw_bytes = await file.read()
        
        # 3. Prétraitement (Redimensionnement)
        processed_buffer, size = process_image_for_api(raw_bytes)
        print(f"Traitement image : {file.filename} -> {size}")

        # 4. Appel IA (C'est ici que ça coûte des crédits !)
        # Note : Pour les tests, commentez la ligne ci-dessous si vous n'avez pas de clé
        result_base64 = await generate_design_proposal(processed_buffer, style=style)
        
        # 5. Réponse
        return JSONResponse(content={
            "status": "success",
            "message": "Espace optimisé avec succès",
            "image": f"data:image/png;base64,{result_base64}" # Format prêt pour le frontend
        })

    except Exception as e:
        print(f"Erreur critique: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/plan")
async def generate_plan(file: UploadFile = File(...)):
    # 1. Validation (Même logique que /optimize)
    if file.content_type not in ["image/jpeg", "image/png", "image/webp"]:
        raise HTTPException(status_code=400, detail="Format invalide")

    try:
        raw_bytes = await file.read()
        processed_buffer, size = process_image_for_api(raw_bytes)

        # APPEL AVEC LE STYLE "plan"
        result_base64 = await generate_design_proposal(processed_buffer, style=InteriorStyle.PLAN.value)
        
        return JSONResponse(content={
            "status": "success",
            "image": f"data:image/png;base64,{result_base64}"
        })

    except Exception as e:
        print(f"Erreur Plan 2D: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))