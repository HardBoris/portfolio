// Única fuente de colores: se usa igual en React y React Native
const marca = "#FF0000";

export const light = {
  fondo: "#FFF0F0",
  superficie: "#F5F5F5",
  borde: "#E5E5E5",
  texto: "#000000",
  textoSuave: "#5C5C5C",
  marca,
  accion: "#D60000",
  accionPresionada: "#A80000",
  sobreAccion: "#FFFFFF",
  enlace: "#D60000",
  exito: "#157F3B",
  alerta: "#FFC107",
  sobreAlerta: "#000000",
  error: "#A80000",
  sobreExito: "#FFFFFF",
  sobreError: "#FFFFFF",
  marcaProfunda: "#4D0000",
  sobreMarcaProfunda: "#FFFFFF",
};

export const dark = {
  ...light,
  fondo: "#000000",
  superficie: "#141414",
  borde: "#333333",
  texto: "#FFFFFF",
  textoSuave: "#A3A3A3",
  enlace: "#FF5C5C",
  exito: "#4ADE80",
  error: "#FF7A7A",
  sobreExito: "#000000",
  sobreError: "#000000",
};
