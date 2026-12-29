"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  INGREDIENTS, PREFERENCES, addToHistory, formatShoppingList, ingredientName,
  recipeById, shoppingList, suggestRecipes, toggleFavorite,
  type MealType, type Preference, type ScoredRecipe,
} from "@/lib/recipes";

const MEAL_TYPES: MealType[] = ["Desayuno", "Comida", "Cena", "Postre", "Snack"];
const LS = { favorites: "gastromind:favorites", history: "gastromind:history", selected: "gastromind:selected" };

function loadList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch { return []; }
}

function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function StepTimer({ minutes }: { minutes: number }) {
  const [remaining, setRemaining] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  const done = remaining === 0;

  useEffect(() => { setRemaining(minutes * 60); setRunning(false); }, [minutes]);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) { setRunning(false); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const progress = minutes > 0 ? Math.round(((minutes * 60 - remaining) / (minutes * 60)) * 100) : 100;
  return (
    <div className="mt-4 rounded-2xl border border-stone-800 bg-stone-950/60 p-4">
      <p className="text-4xl font-black tabular-nums" aria-live="polite">
        {done ? "🔔 ¡Tiempo!" : `⏲️ ${formatClock(remaining)}`}
      </p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-stone-800" role="progressbar"
        aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Progreso del temporizador">
        <div className="h-full bg-amber-400 transition-all" style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => setRunning((r) => !r)} disabled={done}
          className="rounded-full bg-amber-400 px-4 py-2 font-semibold text-stone-950 disabled:opacity-40">
          {running ? "⏸️ Pausar" : "▶️ Iniciar"}
        </button>
        <button type="button" onClick={() => { setRemaining(minutes * 60); setRunning(false); }}
          className="rounded-full border border-stone-700 px-4 py-2">↺ Reiniciar</button>
        <button type="button" onClick={() => setRemaining((r) => r + 60)}
          className="rounded-full border border-stone-700 px-4 py-2">+1 min</button>
      </div>
    </div>
  );
}

export function FridgeMission() {
  const [selected, setSelected] = useState<string[]>(["huevo", "patata", "cebolla"]);
  const [search, setSearch] = useState("");
  const [maxMinutes, setMaxMinutes] = useState<number | undefined>(undefined);
  const [difficulty, setDifficulty] = useState<"Fácil" | "Media" | undefined>(undefined);
  const [mealType, setMealType] = useState<MealType | undefined>(undefined);
  const [preferences, setPreferences] = useState<Preference[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [notice, setNotice] = useState("");
  const hydrated = useRef(false);

  useEffect(() => {
    setFavorites(loadList(LS.favorites));
    setHistory(loadList(LS.history));
    const saved = loadList(LS.selected);
    if (saved.length > 0) setSelected(saved);
    hydrated.current = true;
  }, []);
  useEffect(() => { if (hydrated.current) window.localStorage.setItem(LS.favorites, JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => { if (hydrated.current) window.localStorage.setItem(LS.history, JSON.stringify(history)); }, [history]);
  useEffect(() => { if (hydrated.current) window.localStorage.setItem(LS.selected, JSON.stringify(selected)); }, [selected]);

  const suggestions = useMemo(() => {
    const base = suggestRecipes(selected, 6, { maxMinutes, difficulty, mealType, preferences });
    return onlyFavorites ? base.filter((r) => favorites.includes(r.id)) : base;
  }, [selected, maxMinutes, difficulty, mealType, preferences, onlyFavorites, favorites]);

  const current: ScoredRecipe | null = useMemo(() => {
    if (!activeId) return null;
    const found = suggestions.find((r) => r.id === activeId);
    if (found) return found;
    const recipe = recipeById(activeId);
    if (!recipe) return null;
    const matched = recipe.ingredients.filter((i) => selected.includes(i));
    const missing = recipe.ingredients.filter((i) => !selected.includes(i));
    return { ...recipe, matched, missing, score: 0 };
  }, [activeId, suggestions, selected]);

  const missingAll = useMemo(
    () => shoppingList(current ? [current] : suggestions.slice(0, 3), selected),
    [current, suggestions, selected],
  );

  function toggleIngredient(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  }
  function togglePreference(id: Preference) {
    setPreferences((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  }
  function startCooking(id: string) {
    setActiveId(id); setStep(0);
    setHistory((prev) => addToHistory(prev, id));
  }
  async function copyShoppingList() {
    const text = formatShoppingList(missingAll);
    try { await navigator.clipboard.writeText(text); setNotice("📋 Lista copiada. ¡A comprar!"); }
    catch { setNotice(text); }
  }
  async function shareShoppingList() {
    const text = formatShoppingList(missingAll);
    if (navigator.share) {
      try { await navigator.share({ title: "Lista de la compra GastroMind", text }); return; } catch { /* cancelado */ }
    }
    await copyShoppingList();
  }

  const visibleIngredients = INGREDIENTS.filter((i) =>
    i.name.toLowerCase().includes(search.trim().toLowerCase()));
  const categories = [...new Set(visibleIngredients.map((i) => i.category))];
  const chip = (active: boolean) => active
    ? "rounded-full bg-amber-400 px-3 py-1.5 text-sm font-semibold text-stone-950"
    : "rounded-full border border-stone-700 px-3 py-1.5 text-sm text-stone-200 hover:border-amber-400";

  return (
    <section id="mision" className="mx-auto w-full max-w-6xl px-5 pb-20">
      <h2 className="text-3xl font-bold">🧊 Misión nevera</h2>
      <p className="mt-2 text-stone-300">
        Marca lo que tienes entre {INGREDIENTS.length} ingredientes y GastroMind te propone recetas
        de un catálogo de {suggestRecipes(INGREDIENTS.map((i) => i.id), 999).length} platos, sin registro y sin coste.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor="buscar-ingrediente">Buscar ingrediente</label>
        <input id="buscar-ingrediente" type="search" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="🔎 Buscar ingrediente…" className="w-64 rounded-full border border-stone-700 bg-stone-900 px-4 py-2" />
        <span className="text-sm text-stone-400" role="status">{selected.length} seleccionados</span>
        {selected.length > 0 && (
          <button type="button" onClick={() => setSelected([])} className="text-sm text-amber-300 underline">Limpiar</button>
        )}
      </div>

      {categories.map((category) => (
        <fieldset key={category} className="mt-5">
          <legend className="text-sm font-semibold uppercase tracking-wide text-stone-400">{category}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {visibleIngredients.filter((i) => i.category === category).map((ingredient) => {
              const active = selected.includes(ingredient.id);
              return (
                <button key={ingredient.id} type="button" onClick={() => toggleIngredient(ingredient.id)} aria-pressed={active}
                  className={active ? "rounded-full bg-amber-400 px-4 py-2 font-semibold text-stone-950" : "rounded-full border border-stone-700 px-4 py-2 text-stone-200 hover:border-amber-400"}>
                  {ingredient.emoji} {ingredient.name}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="mt-8 rounded-3xl border border-stone-800 bg-stone-900/60 p-5">
        <h3 className="font-bold">🎛️ Filtros</h3>
        <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Tiempo máximo">
          <span className="text-sm text-stone-400">Tiempo:</span>
          {[undefined, 15, 25, 40].map((value) => (
            <button key={String(value)} type="button" aria-pressed={maxMinutes === value}
              onClick={() => setMaxMinutes(value)} className={chip(maxMinutes === value)}>
              {value === undefined ? "Sin límite" : `≤ ${value} min`}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Dificultad">
          <span className="text-sm text-stone-400">Dificultad:</span>
          {([undefined, "Fácil", "Media"] as const).map((value) => (
            <button key={String(value)} type="button" aria-pressed={difficulty === value}
              onClick={() => setDifficulty(value)} className={chip(difficulty === value)}>
              {value ?? "Todas"}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Tipo de comida">
          <span className="text-sm text-stone-400">Comida:</span>
          <button type="button" aria-pressed={mealType === undefined} onClick={() => setMealType(undefined)} className={chip(mealType === undefined)}>Todas</button>
          {MEAL_TYPES.map((value) => (
            <button key={value} type="button" aria-pressed={mealType === value} onClick={() => setMealType(value)} className={chip(mealType === value)}>{value}</button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Preferencias">
          <span className="text-sm text-stone-400">Preferencias:</span>
          {PREFERENCES.map((pref) => (
            <button key={pref.id} type="button" aria-pressed={preferences.includes(pref.id)}
              onClick={() => togglePreference(pref.id)} className={chip(preferences.includes(pref.id))}>
              {pref.emoji} {pref.label}
            </button>
          ))}
          <button type="button" aria-pressed={onlyFavorites} onClick={() => setOnlyFavorites((v) => !v)} className={chip(onlyFavorites)}>
            ❤️ Solo favoritos
          </button>
        </div>
      </div>

      {history.length > 0 && (
        <p className="mt-6 text-sm text-stone-400">
          🕘 Últimas cocinadas:{" "}
          {history.map((id) => recipeById(id)).filter(Boolean).map((recipe) => (
            <button key={recipe!.id} type="button" onClick={() => startCooking(recipe!.id)}
              className="mr-2 text-amber-300 underline">{recipe!.title}</button>
          ))}
        </p>
      )}

      {suggestions.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-stone-800 p-5 text-stone-300" role="status">
          {selected.length === 0
            ? "Elige al menos un ingrediente y te propongo algo rico."
            : "Ninguna receta encaja con esos filtros. Prueba a quitar alguno. 🧠"}
        </p>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {suggestions.map((recipe) => {
            const isFavorite = favorites.includes(recipe.id);
            return (
              <article key={recipe.id} className="flex flex-col rounded-3xl border border-stone-800 bg-stone-900/70 p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xl font-bold">{recipe.title}</h3>
                  <button type="button" aria-pressed={isFavorite}
                    aria-label={isFavorite ? `Quitar ${recipe.title} de favoritos` : `Guardar ${recipe.title} en favoritos`}
                    onClick={() => setFavorites((prev) => toggleFavorite(prev, recipe.id))}
                    className="text-2xl leading-none">{isFavorite ? "❤️" : "🤍"}</button>
                </div>
                <p className="mt-2 flex-1 text-sm text-stone-300">{recipe.description}</p>
                <p className="mt-3 text-sm text-amber-300">⏱️ {recipe.minutes} min · {recipe.difficulty} · {recipe.mealType}</p>
                {recipe.tags.length > 0 && (
                  <p className="mt-1 text-xs text-stone-400">
                    {recipe.tags.map((tag) => PREFERENCES.find((p) => p.id === tag)?.label ?? tag).join(" · ")}
                  </p>
                )}
                <p className="mt-2 text-sm text-stone-400">Tienes: {recipe.matched.map(ingredientName).join(", ") || "—"}</p>
                {recipe.missing.length > 0
                  ? <p className="text-sm text-stone-500">Te falta: {recipe.missing.map(ingredientName).join(", ")}</p>
                  : <p className="text-sm text-emerald-300">✅ ¡Tienes todo!</p>}
                <button type="button" onClick={() => startCooking(recipe.id)}
                  className="mt-4 rounded-full bg-amber-400 px-4 py-2 font-semibold text-stone-950">Cocinar paso a paso</button>
              </article>
            );
          })}
        </div>
      )}

      <section className="mt-8 rounded-3xl border border-stone-800 bg-stone-900/60 p-6" aria-label="Lista de la compra">
        <h3 className="text-xl font-bold">🛒 Lista de la compra</h3>
        <p className="mt-1 text-sm text-stone-400">
          {current ? `Lo que te falta para «${current.title}».` : "Lo que te falta para las 3 primeras propuestas."}
        </p>
        {missingAll.length === 0
          ? <p className="mt-3 text-emerald-300">🎉 No te falta nada.</p>
          : <ul className="mt-3 list-disc space-y-1 pl-5 text-stone-200">
              {missingAll.map((id) => <li key={id}>{ingredientName(id)}</li>)}
            </ul>}
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={copyShoppingList} className="rounded-full bg-amber-400 px-4 py-2 font-semibold text-stone-950">📋 Copiar lista</button>
          <button type="button" onClick={shareShoppingList} className="rounded-full border border-stone-700 px-4 py-2">📤 Compartir</button>
        </div>
        {notice && <p className="mt-3 whitespace-pre-line text-sm text-amber-300" role="status">{notice}</p>}
      </section>

      {current && (
        <section aria-live="polite" className="mt-8 rounded-3xl border border-amber-400/40 bg-stone-900 p-6">
          <h3 className="text-2xl font-bold">👩‍🍳 Modo cocina: {current.title}</h3>
          <p className="mt-1 text-stone-400">Paso {step + 1} de {current.steps.length} · ⏱️ {current.minutes} min en total</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-stone-800" role="progressbar"
            aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={current.steps.length} aria-label="Progreso de la receta">
            <div className="h-full bg-amber-400 transition-all" style={{ width: `${((step + 1) / current.steps.length) * 100}%` }} />
          </div>
          <p className="mt-4 text-lg">{current.steps[step].text}</p>
          {current.steps[step].timerMinutes !== undefined && (
            <StepTimer key={`${current.id}-${step}`} minutes={current.steps[step].timerMinutes} />
          )}
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}
              className="rounded-full border border-stone-700 px-4 py-2 disabled:opacity-40">Anterior</button>
            {step < current.steps.length - 1 ? (
              <button type="button" onClick={() => setStep(step + 1)}
                className="rounded-full bg-amber-400 px-4 py-2 font-semibold text-stone-950">Siguiente paso</button>
            ) : (
              <p className="font-semibold text-amber-300">🎉 ¡A comer! Guardada en tu historial.</p>
            )}
            <button type="button" onClick={() => { setActiveId(null); setStep(0); }}
              className="rounded-full border border-stone-700 px-4 py-2">Salir del modo cocina</button>
          </div>
        </section>
      )}
    </section>
  );
}
