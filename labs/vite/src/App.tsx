import { useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { reclutar, sumarCreditos } from "../../../packages/dominio/reclutar";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { Catalogo } from "./Catalogo";

export function App() {
  const [mostrarCatalogo, setMostrarCatalogo] = useState(true);
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null);
  const [equipo, setEquipo] = useState<Heroe[]>([]);
  const [mision, setMision] = useState<{ nombre?: string | null; presupuesto?: number | null } | undefined>(undefined);

  const resumen = resumirEquipo(equipo);
  const etiqueta = etiquetaMision(mision);

  const manejarReclutar = (heroe: Heroe) => {
    setSeleccionado(heroe);
    setEquipo(actual => reclutar(actual, heroe));
  };

  return <main>
    <header><p>RETO 04 / MI LABORATORIO</p><h1>NEXO</h1><p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p></header>

    <p>Héroe seleccionado: {seleccionado ? seleccionado.nombre : "ninguno"}</p>

    <section>
      <h3>Mi equipo ({equipo.length}/4)</h3>
      <p>Coste total: {sumarCreditos(...equipo.map(h => h.coste))} créditos · Potencia: {resumen.potencia}</p>
      <p>Roles: {resumen.roles.length > 0 ? resumen.roles.join(", ") : "ninguno"}</p>
      {equipo.length === 4 && <p>Equipo completo: no puedes reclutar más héroes.</p>}
    </section>

    <section>
      <h3>Misión: {etiqueta.nombre}</h3>
      <p>Presupuesto: {etiqueta.presupuesto} créditos</p>
      <button onClick={() => setMision(undefined)}>Sin misión</button>
      <button onClick={() => setMision({ nombre: "Patrulla nocturna", presupuesto: 0 })}>Misión con presupuesto 0</button>
    </section>

    <button onClick={() => setMostrarCatalogo(v => !v)}>
      {mostrarCatalogo ? "Ocultar catálogo" : "Mostrar catálogo"}
    </button>
    {mostrarCatalogo && <Catalogo onReclutar={manejarReclutar} />}
  </main>;
}