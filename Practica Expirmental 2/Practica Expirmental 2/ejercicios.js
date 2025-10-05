
// BLOQUE 1: ARREGLOS DE OBJETOS - SISTEMA DE BIBLIOTECA

// 1. Registrar libros en un arreglo
// Cada libro es como un pequeño universo con título, autor y año. 
// Aquí vamos a empezar a llenar nuestra biblioteca digital.
let libros = [
  { titulo: "Romeo y Julieta", autor: "William Shakespeare", año: 1597 },
  { titulo: "Cementerio de mascotas", autor: "Stephen King", año: 1983 },
  { titulo: "It", autor: "Stephen King", año: 1986 },
  { titulo: "Historia de dos ciudades", autor: "Charles Dickens", año: 1859 },
  { titulo: "Harry Potter y el cáliz de fuego", autor: "J. K. Rowling", año: 2000 }
];

// Mostrar todos los libros registrados, como si estuviéramos mostrando la estantería completa.
console.log("=== LISTA COMPLETA DE LIBROS ===");
console.log(libros);

// 2. Buscar un libro por título
// Esto es como buscar un libro específico entre todos los que tenemos.
let buscarTitulo = "It";
let encontrado = false;

for (let i = 0; i < libros.length; i++) {
  if (libros[i].titulo === buscarTitulo) {
    console.log(`Libro encontrado: ${libros[i].titulo}, Autor: ${libros[i].autor}, Año: ${libros[i].año}`);
    encontrado = true;
    break;
  }
}

if (!encontrado) {
  console.log(`No se encontró el libro con el título "${buscarTitulo}"`);
}

// 3. Contar libros publicados después del año 2000
// Recorremos la lista para ver cuántos libros son relativamente nuevos.
let contador = 0;
for (let i = 0; i < libros.length; i++) {
  if (libros[i].año > 2000) {
    contador++;
  }
}
console.log(`Libros publicados después del año 2000: ${contador}`);

// 4. Concatenar todos los títulos en una sola cadena
// Es como escribir un pequeño resumen con los nombres de todos los libros.
let titulosConcatenados = "";
for (let i = 0; i < libros.length; i++) {
  titulosConcatenados += libros[i].titulo;
  if (i < libros.length - 1) {
    titulosConcatenados += " – ";
  }
}
console.log("Títulos concatenados:");
console.log(titulosConcatenados);

// 5. Actualizar el año de publicación de un libro
// A veces los datos cambian, y nuestra biblioteca debe reflejar eso.
let tituloActualizar = "Harry Potter y el cáliz de fuego";
let nuevoAño = 2005;
let actualizado = false;

for (let i = 0; i < libros.length; i++) {
  if (libros[i].titulo === tituloActualizar) {
    libros[i].año = nuevoAño;
    actualizado = true;
    break;
  }
}

if (actualizado) {
  console.log(`Se actualizó el año del libro "${tituloActualizar}" a ${nuevoAño}.`);
} else {
  console.log(`No se encontró el libro "${tituloActualizar}" para actualizar.`);
}

console.log("Lista actualizada de libros:");
console.log(libros);


// BLOQUE 2: PILA DE OBJETOS - LA MEMORIA DE LOS LIBROS


// Aquí vamos a simular una pila de libros. LIFO: lo último que entra es lo primero que sale.
let pilaLibros = [];

// 6. Agregar libros a la pila (push)
// Vamos poniendo libros uno sobre otro, como apilando en la mesa.
pilaLibros.push({ titulo: "Romeo y Julieta", autor: "William Shakespeare", año: 1597 });
pilaLibros.push({ titulo: "Cementerio de mascotas", autor: "Stephen King", año: 1983 });
pilaLibros.push({ titulo: "It", autor: "Stephen King", año: 1986 });

console.log("\n=== PILA ACTUAL DE LIBROS ===");
console.log(pilaLibros);

// 7. Eliminar el último libro ingresado (pop)
// Sacamos el libro que estaba arriba de la pila.
let libroEliminado = pilaLibros.pop();
console.log("\nLibro eliminado con pop():");
console.log(libroEliminado);

// 8. Ver el libro en la cima de la pila (peek)
// Solo miramos el último libro agregado, sin sacarlo.
if (pilaLibros.length > 0) {
  let libroCima = pilaLibros[pilaLibros.length - 1];
  console.log("\nLibro en la cima de la pila:");
  console.log(libroCima);
} else {
  console.log("\nLa pila está vacía, no hay libro en la cima.");
}

// 9. Verificar si la pila está vacía (isEmpty)
// Revisión simple: si la pila está vacía o todavía tiene libros.
if (pilaLibros.length === 0) {
  console.log("\nLa pila está vacía.");
} else {
  console.log(`\nLa pila tiene ${pilaLibros.length} libros.`);
}

// 10. Vaciar completamente la pila
// Sacamos todos los libros hasta que no quede ninguno.
while (pilaLibros.length > 0) {
  pilaLibros.pop();
}

console.log("\nLa pila se ha vaciado completamente.");
console.log(pilaLibros);

// FIN DEL JUEGO
// La verdad, trabajar con arreglos y pilas no es tan complicado,
// pero ayuda a pensar cómo se maneja la información y la memoria en programación.

