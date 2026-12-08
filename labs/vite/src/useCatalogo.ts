import { useEffect, useState } from "react";
import { cargarJSON } from "../../../packages/dominio/cargar";
import type { Heroe } from "../../../packages/dominio/tipos";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import { validarCatalogo } from "./validarCatalogo";
import { catalogoInvalido } from "./fixtures/catalogoInvalido";

export function useCatalogo(url: string) {
  const [carga, setCarga] = useState<EstadoCarga<Heroe[]>>({ estado: "cargando" });
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    if (new URLSearchParams(location.search).get("fixture") === "invalido") {
      try {
        setCarga({ estado: "listo", datos: validarCatalogo(catalogoInvalido) });
      } catch (e) {
        setCarga({ estado: "error", mensaje: e instanceof Error ? e.message : String(e) });
      }
      return;
    }

    const controller = new AbortController();
    setCarga({ estado: "cargando" });
    cargarJSON<unknown>(url, controller.signal)
      .then((datos) => setCarga({ estado: "listo", datos: validarCatalogo(datos) }))
      .catch((e) => {
        if (!controller.signal.aborted) {
          setCarga({ estado: "error", mensaje: e instanceof Error ? e.message : String(e) });
        }
      });
    return () => controller.abort();
  }, [url, intento]);

  const reintentar = () => setIntento((n) => n + 1);
  return { carga, reintentar };
}
