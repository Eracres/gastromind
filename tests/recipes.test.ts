import assert from "node:assert/strict";
import test from "node:test";
import { suggestRecipes } from "../src/lib/recipes.ts";

test("propone tortilla cuando hay huevo, patata y cebolla", () => {
  const [first] = suggestRecipes(["huevo", "patata", "cebolla"]);
  assert.equal(first.id, "tortilla");
  assert.equal(first.missing.length, 0);
});

test("devuelve máximo 3 propuestas", () => {
  assert.ok(suggestRecipes(["huevo", "pasta", "pollo", "queso", "arroz"]).length <= 3);
});

test("sin ingredientes no propone nada", () => {
  assert.equal(suggestRecipes([]).length, 0);
});
