import type { Heroe } from "./tipos";

export const filtrarHeroes = (heroes: Heroe[], texto: string): Heroe[] => {
  const busqueda = texto.trim().toLocaleLowerCase();
  if (busqueda === "") return heroes;
  return heroes.filter((heroe) => heroe.nombre.toLocaleLowerCase().includes(busqueda));
};
