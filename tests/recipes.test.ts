import assert from "node:assert/strict";
import test from "node:test";
import {
  INGREDIENTS, RECIPES, addToHistory, formatShoppingList, matchesFilters,
  shoppingList, suggestRecipes, toggleFavorite,
} from "../src/lib/recipes.ts";

test("propone tortilla cuando hay huevo, patata y cebolla", () => {
  const [first] = suggestRecipes(["huevo", "patata", "cebolla"]);
  assert.equal(first.id, "tortilla");
  assert.equal(first.missing.length, 0);
});

test("devuelve máximo 3 propuestas por defecto", () => {
  assert.ok(suggestRecipes(["huevo", "pasta", "pollo", "queso", "arroz"]).length <= 3);
});

test("sin ingredientes no propone nada", () => {
  assert.equal(suggestRecipes([]).length, 0);
});

test("catálogo amplio: al menos 30 ingredientes y 18 recetas con ids únicos", () => {
  assert.ok(INGREDIENTS.length >= 30);
  assert.ok(RECIPES.length >= 18);
  assert.equal(new Set(INGREDIENTS.map((i) => i.id)).size, INGREDIENTS.length);
  assert.equal(new Set(RECIPES.map((r) => r.id)).size, RECIPES.length);
  const known = new Set(INGREDIENTS.map((i) => i.id));
  for (const recipe of RECIPES) {
    for (const id of recipe.ingredients) assert.ok(known.has(id), `${recipe.id} usa ${id}`);
    assert.ok(recipe.steps.length >= 2, recipe.id);
  }
});

test("filtro por tiempo máximo", () => {
  const all = INGREDIENTS.map((i) => i.id);
  const quick = suggestRecipes(all, 50, { maxMinutes: 15 });
  assert.ok(quick.length > 0);
  assert.ok(quick.every((r) => r.minutes <= 15));
});

test("filtro por dificultad y tipo de comida", () => {
  const all = INGREDIENTS.map((i) => i.id);
  const desserts = suggestRecipes(all, 50, { mealType: "Postre", difficulty: "Fácil" });
  assert.ok(desserts.length > 0);
  assert.ok(desserts.every((r) => r.mealType === "Postre" && r.difficulty === "Fácil"));
});

test("preferencias combinadas: vegano y sin gluten", () => {
  const all = INGREDIENTS.map((i) => i.id);
  const result = suggestRecipes(all, 50, { preferences: ["vegano", "sin-gluten"] });
  assert.ok(result.length > 0);
  assert.ok(result.every((r) => r.tags.includes("vegano") && r.tags.includes("sin-gluten")));
});

test("matchesFilters rechaza lo que no encaja", () => {
  const tortilla = RECIPES.find((r) => r.id === "tortilla")!;
  assert.equal(matchesFilters(tortilla, { maxMinutes: 10 }), false);
  assert.equal(matchesFilters(tortilla, { preferences: ["vegano"] }), false);
  assert.equal(matchesFilters(tortilla, { mealType: "Cena" }), true);
});

test("lista de la compra sin duplicados ni ingredientes que ya tienes", () => {
  const tortilla = RECIPES.find((r) => r.id === "tortilla")!;
  const huevos = RECIPES.find((r) => r.id === "huevos-tomate")!;
  const list = shoppingList([tortilla, huevos], ["huevo", "cebolla"]);
  assert.deepEqual(new Set(list), new Set(["patata", "tomate", "pan"]));
  assert.equal(list.length, 3);
});

test("formato de lista de la compra para copiar/compartir", () => {
  assert.match(formatShoppingList(["patata"]), /Lista de la compra GastroMind/);
  assert.match(formatShoppingList(["patata"]), /Patata/);
  assert.match(formatShoppingList([]), /no te falta nada/);
});

test("favoritos: alternar añade y quita", () => {
  assert.deepEqual(toggleFavorite([], "tortilla"), ["tortilla"]);
  assert.deepEqual(toggleFavorite(["tortilla"], "tortilla"), []);
  assert.deepEqual(toggleFavorite(["tortilla"], "lentejas"), ["tortilla", "lentejas"]);
});

test("historial: último primero, sin duplicados y con límite", () => {
  assert.deepEqual(addToHistory(["a", "b"], "b"), ["b", "a"]);
  assert.deepEqual(addToHistory(["a", "b", "c"], "d", 3), ["d", "a", "b"]);
});
