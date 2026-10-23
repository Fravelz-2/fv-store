export async function parseJsonResponse<T>(response: Response): Promise<T> {
  const text = await response.text();
  if (!text.trim()) {
    throw new Error("El servidor no devolvió datos.");
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error("Respuesta inválida del servidor.");
  }
}
