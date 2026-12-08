import type { Heroe } from "./tipos";

export function resumirEquipo(equipo: Heroe[]) {
  const coste = equipo.reduce((total, heroe) => total + heroe.coste, 0);
  const sumaPromedios = equipo.reduce(
    (total, heroe) => total + (heroe.fuerza + heroe.inteligencia + heroe.velocidad) / 3,
    0,
  );
  const potencia = Math.round(sumaPromedios);
  const roles = [...new Set(equipo.map((heroe) => heroe.rol))];
  return { coste, potencia, roles };
}
