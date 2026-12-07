import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import { validarCatalogo } from "./validarCatalogo";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { catalogoInvalido } from "./fixtures/catalogoInvalido";

export function App() {
  const [carga, setCarga] = useState<EstadoCarga<Heroe[]>>({
    estado: "cargando",
  });
  const [intento, setIntento] = useState(0);
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null);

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
    setCarga({ estado: "cargando" });
    fetch(
      (import.meta.env.VITE_API_URL ||
        "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo",
      { signal: controller.signal },
    )
      .then((r) => {
        if (!r.ok) throw new Error("No pudimos cargar los héroes");
        return r.json();
      })
      .then((datos: unknown) =>
        setCarga({ estado: "listo", datos: validarCatalogo(datos) }),
      )
      .catch((e) => {
        if (!controller.signal.aborted)
          setCarga({
            estado: "error",
            mensaje: e instanceof Error ? e.message : String(e),
          });
      });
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
      {carga.estado === "listo" && (
        <>
          <h2>{carga.datos.length} héroes disponibles</h2>
          <p>
            Héroe seleccionado: {seleccionado ? seleccionado.nombre : "ninguno"}
          </p>
          <div className="catalogo">
            {carga.datos.map((heroe) => (
              <TarjetaHeroe
                key={heroe.id}
                heroe={heroe}
                onReclutar={setSeleccionado}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
