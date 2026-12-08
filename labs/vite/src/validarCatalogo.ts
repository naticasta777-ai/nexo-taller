import { z } from "zod";
import type { Heroe } from "../../../packages/dominio/tipos";
import { esObjeto } from "../../../packages/dominio/estado";

const HeroeSchema: z.ZodType<Heroe> = z.object({
  id: z.number(),
  nombre: z.string(),
  rol: z.string(),
  coste: z.number(),
  fuerza: z.number(),
  inteligencia: z.number(),
  velocidad: z.number(),
  arte: z
    .object({
      retrato: z.string(),
      columnas: z.number(),
      filas: z.number(),
      columna: z.number(),
      fila: z.number(),
    })
    .optional(),
});

const CatalogoSchema = z.object({ heroes: z.array(HeroeSchema) });

export function validarCatalogo(valor: unknown): Heroe[] {
  if (!esObjeto(valor)) throw new Error("La respuesta no es un objeto");
  const resultado = CatalogoSchema.safeParse(valor);
  if (!resultado.success) {
    const problema = resultado.error.issues[0];
    throw new Error("Catálogo inválido en " + problema.path.join(".") + ": " + problema.message);
  }
  return resultado.data.heroes;
}
