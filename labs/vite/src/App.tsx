import type { Heroe } from "../../../packages/dominio/tipos";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { Catalogo } from "./Catalogo";
import { useReducer, useState } from "react";
import { equipoReducer } from "../../../packages/dominio/equipoReducer";
import { sumarCreditos } from "../../../packages/dominio/reclutar";

export function App() {
  const [mostrarCatalogo, setMostrarCatalogo] = useState(true);
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null);
  const [mision, setMision] = useState<
    { nombre?: string | null; presupuesto?: number | null } | undefined
  >(undefined);

  const etiqueta = etiquetaMision(mision);
  const [ids, despachar] = useReducer(equipoReducer, []);
  const [conocidos, setConocidos] = useState<Record<number, Heroe>>({});
  const equipo = ids.flatMap((id) => (conocidos[id] ? [conocidos[id]] : []));
  const resumen = resumirEquipo(equipo);

  const manejarReclutar = (heroe: Heroe) => {
    setSeleccionado(heroe);
    setConocidos((actual) => ({ ...actual, [heroe.id]: heroe }));
    despachar({ tipo: "añadir", id: heroe.id });
  };

  return (
    <main>
      <header>
        <p>RETO 04 / MI LABORATORIO</p>
        <h1>NEXO</h1>
        <p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
      </header>

      <p>
        Héroe seleccionado: {seleccionado ? seleccionado.nombre : "ninguno"}
      </p>

      <section>
        <h3>Mi equipo ({equipo.length}/4)</h3>
        <p>
          Coste total: {sumarCreditos(...equipo.map((h) => h.coste))} créditos ·
          Potencia: {resumen.potencia}
        </p>
        <p>
          Roles:{" "}
          {resumen.roles.length > 0 ? resumen.roles.join(", ") : "ninguno"}
        </p>
        {equipo.length === 4 && (
          <p>Equipo completo: no puedes reclutar más héroes.</p>
        )}
        <ul>
          {equipo.map((h) => (
            <li key={h.id}>
              {h.nombre}{" "}
              <button onClick={() => despachar({ tipo: "retirar", id: h.id })}>
                Retirar
              </button>
            </li>
          ))}
        </ul>
        {equipo.length > 0 && (
          <button onClick={() => despachar({ tipo: "vaciar" })}>
            Vaciar equipo
          </button>
        )}
      </section>

      <section>
        <h3>Misión: {etiqueta.nombre}</h3>
        <p>Presupuesto: {etiqueta.presupuesto} créditos</p>
        <button onClick={() => setMision(undefined)}>Sin misión</button>
        <button
          onClick={() =>
            setMision({ nombre: "Patrulla nocturna", presupuesto: 0 })
          }
        >
          Misión con presupuesto 0
        </button>
      </section>

      <button onClick={() => setMostrarCatalogo((v) => !v)}>
        {mostrarCatalogo ? "Ocultar catálogo" : "Mostrar catálogo"}
      </button>
      {mostrarCatalogo && <Catalogo onReclutar={manejarReclutar} />}
    </main>
  );
}
