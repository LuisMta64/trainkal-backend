// export const calculePerGrams = (
//   nutrienteEnGramoBase: number, // ej: 20g de proteína
//   gramosBase: number,            // ej: 30g
//   gramosAObtenerValor: number       // ej: 56g
// ): number => {
//   return Number(
//     ((nutrienteEnGramoBase * gramosAObtenerValor) / gramosBase).toFixed(2)
//   );
// };

export const calculePerGrams = (
  nuetrienteEnBase: number,
  gramosBase: number,
  gramosConsumidos: number
): number => {
  return Number(((nuetrienteEnBase * gramosConsumidos) / gramosBase).toFixed(2));
};