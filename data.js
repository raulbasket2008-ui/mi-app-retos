export const retosDiarios = [];
export const tiendaVicios = [];

const categorias = ["Deporte", "Mente", "Nutrición"];

for (let i = 1; i <= 100; i++) {
  retosDiarios.push({
    id: i,
    nombre: `Reto #${i}`,
    categoria: categorias[i % 3],
    puntos: 3 + (i % 5),
  });
}

for (let i = 1; i <= 200; i++) {
  tiendaVicios.push({
    id: i,
    nombre: `Vicio #${i}`,
    precio: 10 + (i % 40),
  });
}
