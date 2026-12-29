export type Ingredient = { id: string; name: string; emoji: string; category: string };

export const INGREDIENTS: Ingredient[] = [
  { id: "huevo", name: "Huevos", emoji: "🥚", category: "Proteína" },
  { id: "pollo", name: "Pollo", emoji: "🍗", category: "Proteína" },
  { id: "atun", name: "Atún", emoji: "🐟", category: "Proteína" },
  { id: "carne", name: "Carne picada", emoji: "🥩", category: "Proteína" },
  { id: "jamon", name: "Jamón", emoji: "🍖", category: "Proteína" },
  { id: "gambas", name: "Gambas", emoji: "🦐", category: "Proteína" },
  { id: "salmon", name: "Salmón", emoji: "🍣", category: "Proteína" },
  { id: "lentejas", name: "Lentejas", emoji: "🫘", category: "Legumbres" },
  { id: "garbanzos", name: "Garbanzos", emoji: "🧆", category: "Legumbres" },
  { id: "queso", name: "Queso", emoji: "🧀", category: "Lácteos" },
  { id: "leche", name: "Leche", emoji: "🥛", category: "Lácteos" },
  { id: "yogur", name: "Yogur", emoji: "🍦", category: "Lácteos" },
  { id: "tomate", name: "Tomate", emoji: "🍅", category: "Verdura" },
  { id: "cebolla", name: "Cebolla", emoji: "🧅", category: "Verdura" },
  { id: "patata", name: "Patata", emoji: "🥔", category: "Verdura" },
  { id: "pimiento", name: "Pimiento", emoji: "🫑", category: "Verdura" },
  { id: "zanahoria", name: "Zanahoria", emoji: "🥕", category: "Verdura" },
  { id: "calabacin", name: "Calabacín", emoji: "🥒", category: "Verdura" },
  { id: "espinacas", name: "Espinacas", emoji: "🥬", category: "Verdura" },
  { id: "champinones", name: "Champiñones", emoji: "🍄", category: "Verdura" },
  { id: "aguacate", name: "Aguacate", emoji: "🥑", category: "Verdura" },
  { id: "arroz", name: "Arroz", emoji: "🍚", category: "Base" },
  { id: "pasta", name: "Pasta", emoji: "🍝", category: "Base" },
  { id: "pan", name: "Pan", emoji: "🍞", category: "Base" },
  { id: "harina", name: "Harina", emoji: "🌾", category: "Base" },
  { id: "tortillas", name: "Tortillas de trigo", emoji: "🌯", category: "Base" },
  { id: "ajo", name: "Ajo", emoji: "🧄", category: "Extra" },
  { id: "limon", name: "Limón", emoji: "🍋", category: "Extra" },
  { id: "platano", name: "Plátano", emoji: "🍌", category: "Fruta" },
  { id: "manzana", name: "Manzana", emoji: "🍎", category: "Fruta" },
  { id: "chocolate", name: "Chocolate", emoji: "🍫", category: "Extra" },
];

export type MealType = "Desayuno" | "Comida" | "Cena" | "Postre" | "Snack";
export type Preference = "vegetariano" | "vegano" | "sin-gluten" | "saludable" | "picante";

export const PREFERENCES: { id: Preference; label: string; emoji: string }[] = [
  { id: "vegetariano", label: "Vegetariano", emoji: "🥦" },
  { id: "vegano", label: "Vegano", emoji: "🌱" },
  { id: "sin-gluten", label: "Sin gluten", emoji: "🚫🌾" },
  { id: "saludable", label: "Saludable", emoji: "💚" },
  { id: "picante", label: "Picante", emoji: "🌶️" },
];

export type Recipe = {
  id: string; title: string; description: string; minutes: number;
  difficulty: "Fácil" | "Media"; mealType: MealType; tags: Preference[];
  ingredients: string[]; steps: { text: string; timerMinutes?: number }[];
};

export const RECIPES: Recipe[] = [
  { id:"tortilla", title:"Tortilla jugosa de la nevera", description:"Clásica, rápida y perfecta para aprovechar huevos y patata.", minutes:25, difficulty:"Fácil", mealType:"Cena", tags:["vegetariano","sin-gluten"],
    ingredients:["huevo","patata","cebolla"],
    steps:[{text:"Pela y corta la patata y la cebolla en láminas finas."},{text:"Fríelas a fuego suave hasta que estén tiernas.",timerMinutes:12},{text:"Mezcla con los huevos batidos y deja reposar.",timerMinutes:5},{text:"Cuaja la tortilla por ambos lados y sirve jugosa.",timerMinutes:4}] },
  { id:"pasta-atun", title:"Pasta exprés de atún y tomate", description:"La cena de emergencia que nunca falla.", minutes:18, difficulty:"Fácil", mealType:"Cena", tags:[],
    ingredients:["pasta","atun","tomate","ajo"],
    steps:[{text:"Cuece la pasta en agua con sal.",timerMinutes:10},{text:"Sofríe ajo y tomate troceado.",timerMinutes:5},{text:"Añade el atún, mezcla con la pasta y sirve."}] },
  { id:"arroz-pollo", title:"Arroz meloso de pollo", description:"Un plato completo con lo básico de la despensa.", minutes:35, difficulty:"Media", mealType:"Comida", tags:["sin-gluten"],
    ingredients:["arroz","pollo","cebolla","tomate"],
    steps:[{text:"Dora el pollo troceado y reserva.",timerMinutes:8},{text:"Sofríe cebolla y tomate.",timerMinutes:6},{text:"Añade arroz y caldo o agua caliente; cocina sin remover demasiado.",timerMinutes:18},{text:"Reposa tapado y sirve.",timerMinutes:5}] },
  { id:"quesadilla", title:"Quesadilla crujiente de pollo", description:"Tortilla tostada, queso fundido y pollo especiado.", minutes:15, difficulty:"Fácil", mealType:"Cena", tags:["picante"],
    ingredients:["tortillas","queso","pollo","tomate"],
    steps:[{text:"Cocina el pollo en tiras con tus especias favoritas.",timerMinutes:7},{text:"Monta la tortilla con queso, pollo y tomate."},{text:"Tuesta hasta que el queso se funda.",timerMinutes:4}] },
  { id:"crema-patata", title:"Crema suave de patata y queso", description:"Reconfortante y muy barata.", minutes:30, difficulty:"Fácil", mealType:"Cena", tags:["vegetariano","sin-gluten"],
    ingredients:["patata","cebolla","leche","queso"],
    steps:[{text:"Pocha la cebolla y añade la patata troceada.",timerMinutes:6},{text:"Cubre con agua o caldo y cuece hasta que esté tierna.",timerMinutes:18},{text:"Tritura con leche y queso hasta que quede cremosa."}] },
  { id:"huevos-tomate", title:"Huevos al plato con tomate", description:"Directo a la sartén, con pan para mojar.", minutes:20, difficulty:"Fácil", mealType:"Cena", tags:["vegetariano"],
    ingredients:["huevo","tomate","cebolla","pan"],
    steps:[{text:"Haz un sofrito de cebolla y tomate.",timerMinutes:10},{text:"Casca los huevos encima y tapa hasta que cuajen.",timerMinutes:6},{text:"Sirve con pan tostado."}] },
  { id:"lentejas", title:"Lentejas guisadas de la abuela", description:"Cuchara, fibra y sabor de siempre.", minutes:45, difficulty:"Media", mealType:"Comida", tags:["vegano","vegetariano","sin-gluten","saludable"],
    ingredients:["lentejas","zanahoria","cebolla","patata","ajo"],
    steps:[{text:"Sofríe cebolla, zanahoria y ajo.",timerMinutes:8},{text:"Añade lentejas, patata y agua; cuece a fuego lento.",timerMinutes:35},{text:"Ajusta de sal y deja reposar.",timerMinutes:5}] },
  { id:"garbanzos-espinacas", title:"Garbanzos con espinacas", description:"Andaluz, rápido y llenísimo de proteína vegetal.", minutes:20, difficulty:"Fácil", mealType:"Comida", tags:["vegano","vegetariano","sin-gluten","saludable","picante"],
    ingredients:["garbanzos","espinacas","ajo","tomate"],
    steps:[{text:"Sofríe el ajo y el tomate con pimentón si tienes.",timerMinutes:5},{text:"Añade garbanzos y espinacas; rehoga.",timerMinutes:8},{text:"Chafa unos garbanzos para espesar y sirve."}] },
  { id:"salmon-limon", title:"Salmón al limón con calabacín", description:"Ligero, elegante y en una sartén.", minutes:20, difficulty:"Fácil", mealType:"Cena", tags:["sin-gluten","saludable"],
    ingredients:["salmon","limon","calabacin","ajo"],
    steps:[{text:"Saltea el calabacín en rodajas y reserva.",timerMinutes:6},{text:"Marca el salmón por la piel.",timerMinutes:5},{text:"Dale la vuelta, añade limón y ajo, y termina.",timerMinutes:3}] },
  { id:"gambas-ajillo", title:"Gambas al ajillo exprés", description:"El aperitivo que se hace solo.", minutes:12, difficulty:"Fácil", mealType:"Snack", tags:["sin-gluten","picante"],
    ingredients:["gambas","ajo","pan"],
    steps:[{text:"Calienta aceite con ajo laminado sin quemarlo.",timerMinutes:3},{text:"Añade las gambas y saltea hasta que cambien de color.",timerMinutes:3},{text:"Sirve burbujeando con pan para mojar."}] },
  { id:"bolonesa", title:"Pasta boloñesa casera", description:"Salsa lenta, pasta al dente, felicidad.", minutes:40, difficulty:"Media", mealType:"Comida", tags:[],
    ingredients:["pasta","carne","tomate","cebolla","zanahoria"],
    steps:[{text:"Sofríe cebolla y zanahoria muy picadas.",timerMinutes:8},{text:"Dora la carne y añade el tomate; chup-chup.",timerMinutes:25},{text:"Cuece la pasta y mézclala con la salsa.",timerMinutes:10}] },
  { id:"revuelto-champinones", title:"Revuelto de champiñones y jamón", description:"Cremoso, rápido y con pan tostado.", minutes:15, difficulty:"Fácil", mealType:"Cena", tags:["sin-gluten"],
    ingredients:["huevo","champinones","jamon","ajo"],
    steps:[{text:"Saltea champiñones y ajo hasta dorar.",timerMinutes:6},{text:"Añade el jamón en tiras.",timerMinutes:2},{text:"Vierte el huevo batido y remueve a fuego bajo.",timerMinutes:3}] },
  { id:"tostada-aguacate", title:"Tostada de aguacate y huevo", description:"Desayuno de cafetería en casa.", minutes:10, difficulty:"Fácil", mealType:"Desayuno", tags:["vegetariano","saludable"],
    ingredients:["pan","aguacate","huevo","limon"],
    steps:[{text:"Tuesta el pan.",timerMinutes:2},{text:"Chafa el aguacate con limón y sal."},{text:"Corona con un huevo a la plancha.",timerMinutes:3}] },
  { id:"tortitas-platano", title:"Tortitas de plátano y avena casera", description:"Dulces sin azúcar añadido, con harina de despensa.", minutes:18, difficulty:"Fácil", mealType:"Desayuno", tags:["vegetariano"],
    ingredients:["platano","huevo","harina","leche"],
    steps:[{text:"Chafa el plátano y mezcla con huevo, harina y leche."},{text:"Reposa la masa.",timerMinutes:5},{text:"Dora cucharadas de masa por ambos lados.",timerMinutes:6}] },
  { id:"ensalada-garbanzos", title:"Ensalada fresca de garbanzos", description:"Sin cocinar, perfecta para llevar.", minutes:10, difficulty:"Fácil", mealType:"Comida", tags:["vegano","vegetariano","sin-gluten","saludable"],
    ingredients:["garbanzos","tomate","cebolla","limon","pimiento"],
    steps:[{text:"Pica tomate, pimiento y cebolla en dados."},{text:"Mezcla con garbanzos escurridos."},{text:"Aliña con limón, aceite y sal; reposa en frío.",timerMinutes:10}] },
  { id:"wok-pollo", title:"Wok de pollo y verduras", description:"Salteado rápido estilo asiático con arroz.", minutes:25, difficulty:"Fácil", mealType:"Cena", tags:["saludable","picante"],
    ingredients:["pollo","pimiento","zanahoria","calabacin","arroz"],
    steps:[{text:"Cuece el arroz.",timerMinutes:15},{text:"Saltea el pollo a fuego fuerte.",timerMinutes:6},{text:"Añade verduras en tiras y saltea al dente.",timerMinutes:5},{text:"Sirve sobre el arroz."}] },
  { id:"yogur-fruta", title:"Bol de yogur, manzana y chocolate", description:"Postre o merienda en 5 minutos.", minutes:5, difficulty:"Fácil", mealType:"Postre", tags:["vegetariano","sin-gluten"],
    ingredients:["yogur","manzana","chocolate"],
    steps:[{text:"Corta la manzana en dados."},{text:"Sirve el yogur, corona con manzana y chocolate rallado."}] },
  { id:"bizcocho-manzana", title:"Bizcocho rápido de manzana", description:"El de yogur de siempre, con manzana.", minutes:50, difficulty:"Media", mealType:"Postre", tags:["vegetariano"],
    ingredients:["harina","huevo","yogur","manzana","leche"],
    steps:[{text:"Precalienta el horno a 180 °C.",timerMinutes:10},{text:"Mezcla huevo, yogur, leche y harina; añade manzana en láminas."},{text:"Hornea hasta que el palillo salga limpio.",timerMinutes:35},{text:"Enfría antes de desmoldar.",timerMinutes:10}] },
  { id:"crema-calabacin", title:"Crema verde de calabacín", description:"Ligera y sedosa, ideal de cena.", minutes:25, difficulty:"Fácil", mealType:"Cena", tags:["vegetariano","sin-gluten","saludable"],
    ingredients:["calabacin","cebolla","patata","queso"],
    steps:[{text:"Pocha cebolla y calabacín.",timerMinutes:8},{text:"Añade patata y agua; cuece.",timerMinutes:15},{text:"Tritura con queso y sirve caliente."}] },
  { id:"arroz-gambas", title:"Arroz salteado con gambas", description:"Tipo tres delicias, pero mejor.", minutes:25, difficulty:"Fácil", mealType:"Comida", tags:["sin-gluten"],
    ingredients:["arroz","gambas","huevo","zanahoria","cebolla"],
    steps:[{text:"Cuece el arroz y déjalo enfriar un poco.",timerMinutes:15},{text:"Haz una tortilla fina y córtala en tiras.",timerMinutes:4},{text:"Saltea gambas, zanahoria y cebolla; mezcla todo.",timerMinutes:6}] },
];

export type RecipeFilters = {
  maxMinutes?: number;
  difficulty?: "Fácil" | "Media";
  mealType?: MealType;
  preferences?: Preference[];
};

export type ScoredRecipe = Recipe & { matched: string[]; missing: string[]; score: number };

export function matchesFilters(recipe: Recipe, filters: RecipeFilters = {}): boolean {
  if (filters.maxMinutes !== undefined && recipe.minutes > filters.maxMinutes) return false;
  if (filters.difficulty && recipe.difficulty !== filters.difficulty) return false;
  if (filters.mealType && recipe.mealType !== filters.mealType) return false;
  if (filters.preferences?.length && !filters.preferences.every((p) => recipe.tags.includes(p))) return false;
  return true;
}

export function suggestRecipes(selected: string[], limit = 3, filters: RecipeFilters = {}): ScoredRecipe[] {
  const chosen = new Set(selected);
  return RECIPES.filter((recipe) => matchesFilters(recipe, filters))
    .map((recipe) => {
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

/** Lista de la compra: ingredientes que faltan para una o varias recetas, sin duplicados. */
export function shoppingList(recipes: Pick<Recipe, "ingredients">[], selected: string[]): string[] {
  const chosen = new Set(selected);
  const missing = new Set<string>();
  for (const recipe of recipes) {
    for (const id of recipe.ingredients) if (!chosen.has(id)) missing.add(id);
  }
  return [...missing].sort((a, b) => ingredientName(a).localeCompare(ingredientName(b), "es"));
}

export function formatShoppingList(ids: string[]): string {
  if (ids.length === 0) return "🛒 Lista de la compra GastroMind: ¡no te falta nada! 🎉";
  const lines = ids.map((id) => {
    const ingredient = INGREDIENTS.find((i) => i.id === id);
    return `- ${ingredient ? `${ingredient.emoji} ` : ""}${ingredientName(id)}`;
  });
  return `🛒 Lista de la compra GastroMind\n${lines.join("\n")}`;
}

/** Favoritos: alterna un id manteniendo el orden de llegada. */
export function toggleFavorite(favorites: string[], id: string): string[] {
  return favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id];
}

/** Historial: lo último cocinado primero, sin duplicados y con límite. */
export function addToHistory(history: string[], id: string, limit = 8): string[] {
  return [id, ...history.filter((h) => h !== id)].slice(0, limit);
}

export function recipeById(id: string): Recipe | undefined {
  return RECIPES.find((r) => r.id === id);
}
