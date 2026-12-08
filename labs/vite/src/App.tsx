import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import { validarCatalogo } from "./validarCatalogo";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { catalogoInvalido } from "./fixtures/catalogoInvalido";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { reclutar, sumarCreditos } from "../../../packages/dominio/reclutar";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { cargarJSON } from "../../../packages/dominio/cargar";

export function App() {
  const [carga, setCarga] = useState<EstadoCarga<Heroe[]>>({
    estado: "cargando",
  });
  const [intento, setIntento] = useState(0);
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [equipo, setEquipo] = useState<Heroe[]>([]);
  const [mision, setMision] = useState<{ nombre?: string | null; presupuesto?: number | null } | undefined>(undefined);
  const etiqueta = etiquetaMision(mision);

  const manejarReclutar = (heroe: Heroe) => {
    setSeleccionado(heroe);
    setEquipo(actual => reclutar(actual, heroe));
  };

  const resumen = resumirEquipo(equipo);

useEffect(() => {
    if (new URLSearchParams(location.search).get("fixture") === "invalido") {
      try {
        setCarga({ estado: "listo", datos: validarCatalogo(catalogoInvalido) });
      } catch (e) {
        setCarga({
          estado: "error",
          mensaje: e instanceof Error ? e.message : String(e),
        });
      }
      return;
    }

    const controller = new AbortController();
    const url =
      (import.meta.env.VITE_API_URL ||
        "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo";

    const cargar = async () => {
      setCarga({ estado: "cargando" });
      try {
        const datos = await cargarJSON<unknown>(url, controller.signal);
        setCarga({ estado: "listo", datos: validarCatalogo(datos) });
      } catch (e) {
        if (!controller.signal.aborted) {
          setCarga({
            estado: "error",
            mensaje: e instanceof Error ? e.message : String(e),
          });
        }
      }
    };

    cargar();
    return () => controller.abort();
  }, [intento]);

  return (
    <main>
      <header>
        <p>RETO 04 / MI LABORATORIO</p>
        <h1>NEXO</h1>
        <p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
      </header>
      {carga.estado === "cargando" && <p role="status">Buscando héroes…</p>}
      {carga.estado === "error" && (
        <div role="alert">
          <p>{carga.mensaje}</p>
          <button onClick={() => setIntento((n) => n + 1)}>Reintentar</button>
        </div>
      )}
    {carga.estado === "listo" && <>
      <h2>{carga.datos.length} héroes disponibles</h2>
      <label>
        Buscar héroe{" "}
        <input type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Ej.: Bruma" />
      </label>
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
      <div className="catalogo">
        {filtrarHeroes(carga.datos, busqueda).map(heroe => (
          <TarjetaHeroe key={heroe.id} heroe={heroe} onReclutar={manejarReclutar} />
        ))}
      </div>
      {filtrarHeroes(carga.datos, busqueda).length === 0 && <p>No hay héroes con ese nombre.</p>}
    </>}
    </main>
  );
}
