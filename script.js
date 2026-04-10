const SCRIPT_URL = "https://script.google.com/macros/s/XXXXXXXX/exec";

const params = new URLSearchParams(window.location.search);
const family = params.get('family') || 'Familia Invitada';
const slots = parseInt(params.get('slots')) || 1;

const familyName = document.getElementById('familyName');
const slotsText = document.getElementById('slots');
const peopleSelect = document.getElementById('peopleCount');
const guestsDiv = document.getElementById('guests');

familyName.innerText = family;
slotsText.innerText = `Hay ${slots} lugares reservados`;

for (let i = 1; i <= slots; i++) {
  const opt = document.createElement('option');
  opt.value = i;
  opt.innerText = i + ' persona(s)';
  peopleSelect.appendChild(opt);
}

peopleSelect.addEventListener('change', () => {
  guestsDiv.innerHTML = '';

  for (let i = 1; i <= peopleSelect.value; i++) {
    const div = document.createElement('div');
    div.classList.add('guest');

    div.innerHTML = `
      <h4>Invitado ${i}</h4>

      <input class="nombre" placeholder="Nombre">
      <input class="apellido" placeholder="Apellido">

      <label>¿Asiste?</label>
      <div class="radio-group">
        <label><input type="radio" name="asiste${i}" value="Si"> Sí</label>
        <label><input type="radio" name="asiste${i}" value="No"> No</label>
      </div>

      <label>Comida</label>
      <select class="comida">
        <option>Ninguno</option>
        <option>Vegetariano</option>
        <option>Vegano</option>
      </select>

      <textarea class="mensaje" placeholder="Mensaje"></textarea>
    `;

    guestsDiv.appendChild(div);
  }
});

/* MUSICA */
const music = document.getElementById('music');
const btn = document.getElementById('musicBtn');

btn.addEventListener('click', () => {
  music.paused ? music.play() : music.pause();
});

/* SUBMIT */
document.getElementById('submitBtn').addEventListener('click', async () => {

  const guests = [];

  document.querySelectorAll('.guest').forEach((g, i) => {
    guests.push({
      nombre: g.querySelector('.nombre').value,
      apellido: g.querySelector('.apellido').value,
      asiste: g.querySelector(`input[name="asiste${i+1}"]:checked`)?.value,
      comida: g.querySelector('.comida').value,
      mensaje: g.querySelector('.mensaje').value
    });
  });

  await fetch(SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify({ family, guests })
  });

  document.getElementById('submitBtn').style.display = 'none';
  document.getElementById('thanks').classList.remove('hidden');
  peopleSelect.dispatchEvent(new Event('change'));
});
/* --- INTERSECTION OBSERVER DE ALTA PRECISIÓN --- */
const revealOptions = {
  threshold: 0.05, // Empieza apenas asome un 5%
  rootMargin: "0px 0px -100px 0px" // Margen inferior para anticipar el scroll
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
    // Opcional: quitar el 'else' si quieres que la animación solo ocurra una vez
  });
}, revealOptions);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));