import { describe, expect, it } from "vitest";
import { equipoReducer } from "../packages/dominio/equipoReducer";

describe("equipoReducer", () => {
  it("añade un héroe", () => {
    expect(equipoReducer([], { tipo: "añadir", id: 1 })).toEqual([1]);
  });

  it("no añade duplicados", () => {
    expect(equipoReducer([1, 2], { tipo: "añadir", id: 2 })).toEqual([1, 2]);
  });

  it("no admite un quinto integrante", () => {
    expect(equipoReducer([1, 2, 3, 4], { tipo: "añadir", id: 5 })).toEqual([1, 2, 3, 4]);
  });

  it("retira un héroe por id", () => {
    expect(equipoReducer([1, 2, 3], { tipo: "retirar", id: 2 })).toEqual([1, 3]);
  });

  it("vacía el equipo", () => {
    expect(equipoReducer([1, 2], { tipo: "vaciar" })).toEqual([]);
  });

  it("no modifica el array original", () => {
    const original = [1, 2];
    const copia = [...original];
    equipoReducer(original, { tipo: "añadir", id: 3 });
    equipoReducer(original, { tipo: "retirar", id: 1 });
    equipoReducer(original, { tipo: "vaciar" });
    expect(original).toEqual(copia);
  });
});