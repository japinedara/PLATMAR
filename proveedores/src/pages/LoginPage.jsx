import { useState } from "react";
import { Boxes, ShieldCheck, UserRound, ClipboardList } from "lucide-react";
import Button from "../components/Button.jsx";
import TextField from "../components/TextField.jsx";
import { iniciarSesion } from "../services/authSimulado.js";
import "./LoginPage.css";

const ROLES = [
  [ShieldCheck, "Administrador", "Registra productos y administra proveedores.", "Registrar producto → Catálogo"],
  [UserRound, "Emprendedor", "Consulta referencias y envía sus solicitudes.", "Catálogo → Mis solicitudes"],
  [ClipboardList, "Gestor de compras", "Gestiona solicitudes y el contacto con proveedores.", "Gestionar solicitudes"],
];

export default function LoginPage() {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [verContrasena, setVerContrasena] = useState(false);
  const [error, setError] = useState(false);
  const [sesion, setSesion] = useState(null);

  async function enviar(event) {
    event.preventDefault();
    const encontrado = await iniciarSesion(usuario.trim(), contrasena);
    setError(!encontrado);
    setSesion(encontrado);
  }

  const cambiar = (actualizar) => (valor) => {
    actualizar(valor);
    setError(false);
  };

  function cerrarSesion() {
    setSesion(null);
    setUsuario("");
    setContrasena("");
    setVerContrasena(false);
  }

  return (
    <div className="pagina">
      <header>
        <div className="marca">
          <span className="logo"><Boxes size={24} strokeWidth={2} aria-hidden="true" /></span>
          <div>
            <strong>Plataforma de Proveedores</strong>
            <small>al por Mayor</small>
          </div>
        </div>
      </header>

      {sesion ? (
        <main className="aviso">
          <span className="etiqueta">{sesion.rol}</span>
          <h1>Todavía estamos trabajando en ello</h1>
          <p>Iniciaste sesión correctamente. Esta sección estará disponible pronto.</p>
          <Button onClick={cerrarSesion}>Cerrar sesión</Button>
        </main>
      ) : (
        <main className="columnas">
          <section>
            <span className="etiqueta">COORDINACIÓN MAYORISTA</span>
            <h1>Conecta necesidades.<br />Coordina compras.</h1>
            <p>Un espacio para solicitar productos de referencia y organizar el contacto con proveedores al por mayor.</p>
            <div className="roles">
              <strong>Un acceso, tres espacios de trabajo</strong>
              {ROLES.map(([Icono, nombre, detalle, ruta]) => (
                <div className="rol" key={nombre}>
                  <Icono size={22} strokeWidth={2} className="icono" aria-hidden="true" />
                  <div>
                    <b>{nombre}</b>
                    <small>{detalle}</small>
                    <small>{ruta}</small>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <form onSubmit={enviar} noValidate>
            <div className="fila">
              <small>Acceso seguro</small>
            </div>
            <h2>Iniciar sesión</h2>
            <p>Ingresa con las credenciales asignadas a tu cuenta.</p>

            <TextField id="usuario" label="Usuario" value={usuario}
              autoComplete="username" onChange={cambiar(setUsuario)} />

            <TextField id="contrasena" label="Contraseña" value={contrasena}
              type={verContrasena ? "text" : "password"}
              autoComplete="current-password" onChange={cambiar(setContrasena)}
              action={
                <button type="button" className="ver" onClick={() => setVerContrasena(!verContrasena)}>
                  {verContrasena ? "Ocultar" : "Mostrar"}
                </button>
              } />

            <Button type="submit">→ Iniciar sesión</Button>
            <small>Tu cuenta determina el rol y las opciones disponibles.</small>

            {error && (
              <div className="error" role="alert">
                <strong>ⓘ Credenciales incorrectas</strong>
                <span>Verifica tu usuario y contraseña e inténtalo de nuevo.</span>
              </div>
            )}
          </form>
        </main>
      )}

      <footer>
        <small>Plataforma de Proveedores al por Mayor</small>
        <small>2026</small>
      </footer>
    </div>
  );
}
