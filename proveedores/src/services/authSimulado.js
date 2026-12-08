// Cuenta inicial de prueba (sin base de datos todavía).
// Se guarda contrasena_hash (SHA-256), nunca la contraseña en texto.
const USUARIOS = [
  {
    usuario: "admin",
    contrasena_hash: "0a5bc3e342432f1bad92ffd51b785343ec72906cdba6a26131060b008e786656",
    rol: "Administrador",
  },
];

async function generarHash(texto) {
  const datos = new TextEncoder().encode(texto);
  const buffer = await crypto.subtle.digest("SHA-256", datos);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Simulación local. Más adelante se reemplaza por una llamada al Core Service.
export async function iniciarSesion(usuario, contrasena) {
  if (!usuario || !contrasena) return null;
  const hash = await generarHash(contrasena);
  return USUARIOS.find((u) => u.usuario === usuario && u.contrasena_hash === hash) || null;
}
