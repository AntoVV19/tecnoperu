// Validación simple del formulario de contacto
const f = document.getElementById('formContacto');
if (f) {
  f.addEventListener('submit', e => {
    e.preventDefault();
    const n = document.getElementById('nombre').value.trim();
    document.getElementById('msg').textContent = `¡Gracias, ${n}! Hemos recibido tu mensaje.`;
    f.reset();
  });
}
