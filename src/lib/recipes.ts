export type Ingredient = { id: string; name: string; emoji: string; category: string };

export const INGREDIENTS: Ingredient[] = [
  { id: "huevo", name: "Huevos", emoji: "🥚", category: "Proteína" },
  { id: "pollo", name: "Pollo", emoji: "🍗", category: "Proteína" },
  { id: "atun", name: "Atún", emoji: "🐟", category: "Proteína" },
  { id: "queso", name: "Queso", emoji: "🧀", category: "Lácteos" },
  { id: "leche", name: "Leche", emoji: "🥛", category: "Lácteos" },
  { id: "tomate", name: "Tomate", emoji: "🍅", category: "Verdura" },
  { id: "cebolla", name: "Cebolla", emoji: "🧅", category: "Verdura" },
  { id: "patata", name: "Patata", emoji: "🥔", category: "Verdura" },
  { id: "arroz", name: "Arroz", emoji: "🍚", category: "Base" },
  { id: "pasta", name: "Pasta", emoji: "🍝", category: "Base" },
  { id: "pan", name: "Pan", emoji: "🍞", category: "Base" },
  { id: "ajo", name: "Ajo", emoji: "🧄", category: "Extra" },
];

export type Recipe = {
  id: string; title: string; description: string; minutes: number;
  difficulty: "Fácil" | "Media"; ingredients: string[]; steps: { text: string; timerMinutes?: number }[];
};

export const RECIPES: Recipe[] = [
  { id:"tortilla", title:"Tortilla jugosa de la nevera", description:"Clásica, rápida y perfecta para aprovechar huevos y patata.", minutes:25, difficulty:"Fácil",
    ingredients:["huevo","patata","cebolla"],
    steps:[{text:"Pela y corta la patata y la cebolla en láminas finas."},{text:"Fríelas a fuego suave hasta que estén tiernas.",timerMinutes:12},{text:"Mezcla con los huevos batidos y deja reposar.",timerMinutes:5},{text:"Cuaja la tortilla por ambos lados y sirve jugosa.",timerMinutes:4}] },
  { id:"pasta-atun", title:"Pasta exprés de atún y tomate", description:"La cena de emergencia que nunca falla.", minutes:18, difficulty:"Fácil",
    ingredients:["pasta","atun","tomate","ajo"],
    steps:[{text:"Cuece la pasta en agua con sal.",timerMinutes:10},{text:"Sofríe ajo y tomate troceado.",timerMinutes:5},{text:"Añade el atún, mezcla con la pasta y sirve."}] },
  { id:"arroz-pollo", title:"Arroz meloso de pollo", description:"Un plato completo con lo básico de la despensa.", minutes:35, difficulty:"Media",
    ingredients:["arroz","pollo","cebolla","tomate"],
    steps:[{text:"Dora el pollo troceado y reserva.",timerMinutes:8},{text:"Sofríe cebolla y tomate.",timerMinutes:6},{text:"Añade arroz y caldo o agua caliente; cocina sin remover demasiado.",timerMinutes:18},{text:"Reposa tapado y sirve.",timerMinutes:5}] },
  { id:"quesadilla", title:"Quesadilla crujiente de pollo", description:"Pan tostado, queso fundido y pollo especiado.", minutes:15, difficulty:"Fácil",
    ingredients:["pan","queso","pollo","tomate"],
    steps:[{text:"Cocina el pollo en tiras con tus especias favoritas.",timerMinutes:7},{text:"Monta el pan con queso, pollo y tomate."},{text:"Tuesta hasta que el queso se funda.",timerMinutes:4}] },
  { id:"crema-patata", title:"Crema suave de patata y queso", description:"Reconfortante y muy barata.", minutes:30, difficulty:"Fácil",
    ingredients:["patata","cebolla","leche","queso"],
    steps:[{text:"Pocha la cebolla y añade la patata troceada.",timerMinutes:6},{text:"Cubre con agua o caldo y cuece hasta que esté tierna.",timerMinutes:18},{text:"Tritura con leche y queso hasta que quede cremosa."}] },
  { id:"huevos-tomate", title:"Huevos al plato con tomate", description:"Directo al horno o a la sartén, con pan para mojar.", minutes:20, difficulty:"Fácil",
    ingredients:["huevo","tomate","cebolla","pan"],
    steps:[{text:"Haz un sofrito de cebolla y tomate.",timerMinutes:10},{text:"Casca los huevos encima y tapa hasta que cuajen.",timerMinutes:6},{text:"Sirve con pan tostado."}] },
];

export type ScoredRecipe = Recipe & { matched: string[]; missing: string[]; score: number };

export function suggestRecipes(selected: string[], limit = 3): ScoredRecipe[] {
  const chosen = new Set(selected);
  return RECIPES.map((recipe) => {
    const matched = recipe.ingredients.filter((i) => chosen.has(i));
    const missing = recipe.ingredients.filter((i) => !chosen.has(i));
    const score = matched.length * 2 - missing.length;
    return { ...recipe, matched, missing, score };
  })
    .filter((r) => r.matched.length > 0)
    .sort((a, b) => b.score - a.score || a.minutes - b.minutes)
    .slice(0, limit);
}

export function ingredientName(id: string): string {
  return INGREDIENTS.find((i) => i.id === id)?.name ?? id;
}
