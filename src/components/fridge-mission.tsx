"use client";

import { useMemo, useState } from "react";
import { INGREDIENTS, ingredientName, suggestRecipes } from "@/lib/recipes";

export function FridgeMission() {
  const [selected, setSelected] = useState<string[]>(["huevo", "patata", "cebolla"]);
  const [activeRecipe, setActiveRecipe] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const suggestions = useMemo(() => suggestRecipes(selected, 3), [selected]);
  const current = suggestions.find((r) => r.id === activeRecipe) ?? null;

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
    setActiveRecipe(null);
    setStep(0);
  }

  return (
    <section id="mision" className="mx-auto w-full max-w-6xl px-5 pb-20">
      <h2 className="text-3xl font-bold">🧊 Misión nevera</h2>
      <p className="mt-2 text-stone-300">Marca lo que tienes y GastroMind te propone 3 recetas al instante, sin registro y sin coste.</p>

      <fieldset className="mt-6">
        <legend className="font-semibold">Tus ingredientes</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {INGREDIENTS.map((ingredient) => {
            const active = selected.includes(ingredient.id);
            return (
              <button key={ingredient.id} type="button" onClick={() => toggle(ingredient.id)} aria-pressed={active}
                className={active ? "rounded-full bg-amber-400 px-4 py-2 font-semibold text-stone-950" : "rounded-full border border-stone-700 px-4 py-2 text-stone-200 hover:border-amber-400"}>
                {ingredient.emoji} {ingredient.name}
              </button>
            );
          })}
        </div>
      </fieldset>

      {suggestions.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-stone-800 p-5 text-stone-300" role="status">Elige al menos un ingrediente y te propongo algo rico.</p>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {suggestions.map((recipe) => (
            <article key={recipe.id} className="flex flex-col rounded-3xl border border-stone-800 bg-stone-900/70 p-5">
              <h3 className="text-xl font-bold">{recipe.title}</h3>
              <p className="mt-2 flex-1 text-sm text-stone-300">{recipe.description}</p>
              <p className="mt-3 text-sm text-amber-300">⏱️ {recipe.minutes} min · {recipe.difficulty}</p>
              <p className="mt-2 text-sm text-stone-400">Tienes: {recipe.matched.map(ingredientName).join(", ") || "—"}</p>
              {recipe.missing.length > 0 && <p className="text-sm text-stone-500">Te falta: {recipe.missing.map(ingredientName).join(", ")}</p>}
              <button type="button" onClick={() => { setActiveRecipe(recipe.id); setStep(0); }}
                className="mt-4 rounded-full bg-amber-400 px-4 py-2 font-semibold text-stone-950">Cocinar paso a paso</button>
            </article>
          ))}
        </div>
      )}

      {current && (
        <section aria-live="polite" className="mt-8 rounded-3xl border border-amber-400/40 bg-stone-900 p-6">
          <h3 className="text-2xl font-bold">👩‍🍳 {current.title}</h3>
          <p className="mt-1 text-stone-400">Paso {step + 1} de {current.steps.length}</p>
          <p className="mt-4 text-lg">{current.steps[step].text}</p>
          {current.steps[step].timerMinutes && <p className="mt-2 text-amber-300">⏲️ Temporizador sugerido: {current.steps[step].timerMinutes} min</p>}
          <div className="mt-5 flex gap-3">
            <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)} className="rounded-full border border-stone-700 px-4 py-2 disabled:opacity-40">Anterior</button>
            {step < current.steps.length - 1 ? (
              <button type="button" onClick={() => setStep(step + 1)} className="rounded-full bg-amber-400 px-4 py-2 font-semibold text-stone-950">Siguiente paso</button>
            ) : (
              <p className="font-semibold text-amber-300">🎉 ¡A comer!</p>
            )}
          </div>
        </section>
      )}
    </section>
  );
}
