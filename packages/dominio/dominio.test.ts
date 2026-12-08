import { describe, expect, it } from "vitest";
import { serializarFiltros } from "./filtros";
import { equipoReducer } from "./equipoReducer";

describe("serializarFiltros", () => {
  it("conserva ñ, espacios y & al decodificar", () => {
    const params = new URLSearchParams(serializarFiltros("Ñandú & Co", "apoyo"));
    expect(params.get("nombre")).toBe("Ñandú & Co");
    expect(params.get("rol")).toBe("apoyo");
  });
});

describe("equipoReducer", () => {
  it("no admite duplicados ni más de 4", () => {
    let estado: number[] = [];
    for (const id of [1, 2, 2, 3, 4, 5]) estado = equipoReducer(estado, { tipo: "añadir", id });
    expect(estado).toEqual([1, 2, 3, 4]);
  });

  it("vaciar deja el equipo sin héroes", () => {
    expect(equipoReducer([1, 2], { tipo: "vaciar" })).toEqual([]);
  });
});
