import { InteriorStyle } from '../types/styles';

// L'URL de notre backend Python (attention au port 8000)
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

/**
 * Fonction générique pour envoyer l'image au backend sur un endpoint précis.
 */
async function sendImageToApi(endpoint: string, imageBase64: string, style: string = InteriorStyle.MODERN): Promise<string> {
  // 1. Conversion Base64 -> Blob
  const base64Response = await fetch(imageBase64);
  const blob = await base64Response.blob();

  // 2. Préparation du FormData
  const formData = new FormData();
  formData.append('file', blob, 'capture.jpg');
  formData.append('style', style);

  // 3. Appel API dynamique
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `Erreur API sur ${endpoint}`);
  }

  // 4. Retourne l'image résultat
  const data = await response.json();
  return data.image;
}

// --- Fonctions exportées utilisées par le Store ---

// 1. Pour le Design (Réalité augmentée)
export async function optimizeSpace(imageBase64: string, style: string = InteriorStyle.MODERN): Promise<string> {
  return sendImageToApi('/optimize', imageBase64, style);
}

// 2. Pour le Plan 2D (Architecte)
export async function generatePlan2D(imageBase64: string): Promise<string> {
  return sendImageToApi('/plan', imageBase64);
}