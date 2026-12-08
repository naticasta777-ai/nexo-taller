import { useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { useCatalogo } from "./useCatalogo";
import { TarjetaHeroe } from "./TarjetaHeroe";

const URL_CATALOGO = (import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo";

export function Catalogo({ onReclutar }: { onReclutar: (heroe: Heroe) => void }) {
  const { carga, reintentar } = useCatalogo(URL_CATALOGO);
  const [busqueda, setBusqueda] = useState("");

  if (carga.estado === "cargando") return <p role="status">Buscando héroes…</p>;
  if (carga.estado === "error") {
    return <div role="alert"><p>{carga.mensaje}</p><button onClick={reintentar}>Reintentar</button></div>;
  }

  const visibles = filtrarHeroes(carga.datos, busqueda);
  return <>
    <h2>{carga.datos.length} héroes disponibles</h2>
    <button onClick={reintentar}>Recargar catálogo</button>
    <label>
      Buscar héroe{" "}
      <input type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Ej.: Bruma" />
    </label>
    <div className="catalogo">
      {visibles.map(heroe => <TarjetaHeroe key={heroe.id} heroe={heroe} onReclutar={onReclutar} />)}
    </div>
    {visibles.length === 0 && <p>No hay héroes con ese nombre.</p>}
  </>;
}