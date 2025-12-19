# Utilisation d'une image Python légère
FROM python:3.10-slim

WORKDIR /app

# Empêche Python de créer des fichiers .pyc
ENV PYTHONDONTWRITEBYTECODE 1
# Force la sortie standard à ne pas être bufferisée (logs en temps réel)
ENV PYTHONUNBUFFERED 1

# Installation des dépendances système si nécessaire (pour OpenCV par exemple)
RUN apt-get update && apt-get install -y --no-install-recommends \
    libgl1 \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

# Copie et installation des requirements
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copie du code
COPY . .

# Port par défaut de FastAPI
EXPOSE 8000

# Lancement avec Uvicorn
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
