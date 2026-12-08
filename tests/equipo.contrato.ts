export function probarReducer(reducer: (estado: number[], accion: {tipo:string; id?:number})=>number[]): boolean {
  const iguales = (a: number[], b: number[]) =>
    a.length === b.length && a.every((valor, i) => valor === b[i]);

  const caso = (estado: number[], accion: { tipo: string; id?: number }, esperado: number[]) => {
    const copia = [...estado];
    const resultado = reducer(estado, accion);
    return iguales(resultado, esperado) && iguales(estado, copia);
  };

  try {
    return (
      caso([], { tipo: "añadir", id: 1 }, [1]) &&
      caso([1, 2], { tipo: "añadir", id: 3 }, [1, 2, 3]) &&
      caso([1, 2], { tipo: "añadir", id: 2 }, [1, 2]) &&
      caso([1, 2, 3, 4], { tipo: "añadir", id: 5 }, [1, 2, 3, 4]) &&
      caso([1, 2, 3], { tipo: "retirar", id: 2 }, [1, 3]) &&
      caso([1, 2], { tipo: "vaciar" }, [])
    );
  } catch {
    return false;
  }
}