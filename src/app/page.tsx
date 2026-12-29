import { FridgeMission } from "@/components/fridge-mission";

export default function Home() {
  return (
    <>
      <section className="mx-auto w-full max-w-6xl px-5 pb-14 pt-10 text-center">
        <p className="font-semibold uppercase tracking-widest text-amber-300">Asistente de cocina con IA</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-5xl font-black leading-tight">¿Qué tienes en la nevera? GastroMind cocina contigo.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-stone-300">Marca tus ingredientes, recibe 3 propuestas y sigue la receta paso a paso con temporizadores. Demo pública sin registro y sin coste.</p>
        <a href="#mision" className="mt-8 inline-block rounded-full bg-amber-400 px-6 py-3 font-bold text-stone-950">Empezar la misión 🧊</a>
      </section>
      <FridgeMission />
    </>
  );
}
