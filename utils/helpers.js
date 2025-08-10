function listToLines(arr, mapFn) {
  if (!arr || !arr.length) return "No hay resultados por ahora.";
  return arr.map(mapFn).join("\n");
}
module.exports = { listToLines };
