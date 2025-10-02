// JS mínimo para mejorar UX
function handleContact(e){
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form).entries());
  const out = document.getElementById('formStatus');
  // Simular envío
  setTimeout(() => {
    out.textContent = `¡Gracias, ${data.nombre}! Te responderemos a ${data.correo} pronto.`;
    form.reset();
  }, 400);
  return false;
}

document.getElementById('year').textContent = new Date().getFullYear();
