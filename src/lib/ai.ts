import { suggestRecipes, type ScoredRecipe } from "./recipes";

/**
 * Arquitectura preparada para IA real: si en el futuro se configura
 * AI_API_KEY, aquí se llamará al proveedor. Sin clave, la demo pública
 * usa el motor local de recetas, sin coste y siempre disponible.
 */
export function hasAiKey(): boolean {
  return Boolean(process.env.AI_API_KEY);
}

export async function proposeRecipes(selected: string[]): Promise<ScoredRecipe[]> {
  // TODO: conectar proveedor de IA cuando haya clave; fallback local siempre.
  return suggestRecipes(selected, 3);
}
