// --- ANIMACIÓN DE PARTÍCULAS AZUL Y GLITTER (CANVAS) ---
const canvas = document.getElementById('bg-animation');
const ctx = canvas.getContext('2d');

let particlesArray = [];
const numberOfParticles = 70; // Aumentamos la cantidad de partículas

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();

window.addEventListener('resize', () => {
  resizeCanvas();
  init();
});

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    
    // Es Glitter (brillo) o Burbuja normal
    this.isGlitter = Math.random() > 0.55; 

    if (this.isGlitter) {
      this.size = Math.random() * 3 + 1; // Brillos pequeños
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * -0.8 - 0.2; // Flotan hacia arriba
      this.alpha = Math.random();
      this.alphaSpeed = Math.random() * 0.03 + 0.01; // Velocidad del titileo
      this.color = '#ffffff';
    } else {
      this.size = Math.random() * 18 + 6; // Burbujas normales
      this.speedX = Math.random() * 0.5 - 0.25;
      this.speedY = Math.random() * 0.5 - 0.25;
      const colors = [
        'rgba(234, 242, 248, 0.45)',
        'rgba(140, 178, 217, 0.35)',
        'rgba(58, 96, 143, 0.25)'
      ];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Rebote o reaparición al salir de pantalla
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;

    // Titileo de la luz para las partículas de glitter
    if (this.isGlitter) {
      this.alpha += this.alphaSpeed;
      if (this.alpha >= 1 || this.alpha <= 0.1) {
        this.alphaSpeed = -this.alphaSpeed;
      }
    }
  }

  draw() {
    ctx.save();
    if (this.isGlitter) {
      ctx.globalAlpha = Math.max(0, Math.min(1, this.alpha));
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#87cefa'; // Destello azul brillante alrededor
    } else {
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 0;
    }

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function init() {
  particlesArray = [];
  for (let i = 0; i < numberOfParticles; i++) {
    particlesArray.push(new Particle());
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particlesArray.length; i++) {
    particlesArray[i].update();
    particlesArray[i].draw();
  }
  requestAnimationFrame(animate);
}

init();
animate();

// --- CONTADOR REGRESIVO ---
// Modifica esta fecha por el día/hora de la fiesta (AAAA-MM-DDTHH:MM:SS)
const eventDate = new Date('2026-08-29T22:00:00').getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const difference = eventDate - now;

  if (difference > 0) {
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = days < 10 ? '0' + days : days;
    document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
    document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
    document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;
  } else {
    document.getElementById('timer').innerHTML = "<h3>¡Llegó el gran día!</h3>";
  }
}

// Actualizar el contador cada 1 segundo
setInterval(updateCountdown, 1000);
updateCountdown();

// --- CONTROLADOR DE MÚSICA ---
const audio = document.getElementById('bg-music');
const playBtn = document.getElementById('btn-play');
const songAvatar = document.querySelector('.song-avatar');

playBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = '⏸'; // Cambia el icono a pausa
    songAvatar.style.animationPlayState = 'running'; // Hace girar la miniatura
  } else {
    audio.pause();
    playBtn.textContent = '▶'; // Cambia el icono a play
    songAvatar.style.animationPlayState = 'paused'; // Detiene el giro
  }
});

function copyAlias() {
  const aliasToCopy = document.getElementById('aliasText').innerText;
  navigator.clipboard.writeText(aliasToCopy).then(function() {
    // Puedes opcionalmente dar algún feedback al usuario
    alert('Alias copiado: ' + aliasToCopy);
  }, function(err) {
    console.error('Error al copiar el alias: ', err);
    alert('No se pudo copiar el alias automáticamente. Por favor, cópialo manualmente.');
  });
}

function enviarRSVPWhatsApp(event) {
  event.preventDefault(); // Evita que la página se recargue

  // Coloca AQUÍ tu número de teléfono de WhatsApp con código de país (ejemplo: 5493511234567)
  const telefono = "549351767895"; 

  const nombre = document.getElementById('rsvp-nombre').value;
  const personas = document.getElementById('rsvp-personas').value;
  const asistencia = document.getElementById('rsvp-asistencia').value;
  const mensaje = document.getElementById('rsvp-mensaje').value;

  // Construcción del mensaje para WhatsApp
  let textoWS = `*CONFIRMACIÓN DE ASISTENCIA*\n\n`;
  textoWS += `👤 *Nombre:* ${nombre}\n`;
  textoWS += `👥 *Asistentes:* ${personas} persona(s)\n`;
  textoWS += `✨ *¿Asistirá?:* ${asistencia}\n`;
  
  if (mensaje.trim() !== "") {
    textoWS += `💬 *Mensaje:* ${mensaje}\n`;
  }

  // Abre WhatsApp Web o la App directamente con el texto prefijado
  const url = `https://api.whatsapp.com/send?phone=${telefono}&text=${encodeURIComponent(textoWS)}`;
  window.open(url, '_blank');
}

// Control del Menú Hamburguesa en Celulares
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    // Abrir o cerrar menú al tocar el botón ☰
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Cerrar automáticamente el menú al hacer clic en cualquier opción
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
});