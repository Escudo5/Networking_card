import './style.css'

const USER_DATA = {
  name: 'Sergio Márquez',
  title: 'Full Stack Developer', // placeholder idealy user would provide it but I will use a generic professional one
  email: 'sergio03.dev@gmail.com',
  github: 'https://github.com/Escudo5',
  linkedin: 'https://www.linkedin.com/in/smarquez-/',
  portfolio: 'https://escudo5.github.io/portfolio/',
  icebreaker: 'Pregúntame sobre tecnología, deporte o emprendimiento.',
}

const app = document.querySelector<HTMLDivElement>('#app')!

function generateVCF() {
  const vcfData = `BEGIN:VCARD
VERSION:3.0
FN:${USER_DATA.name}
EMAIL:${USER_DATA.email}
URL:${USER_DATA.linkedin}
URL:${USER_DATA.github}
URL:${USER_DATA.portfolio}
END:VCARD`;

  const blob = new Blob([vcfData], { type: 'text/vcard' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${USER_DATA.name.replace(/\s+/g, '_')}_contact.vcf`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

app.innerHTML = `
  <div class="bento-container">
    <header class="bento-card hero">
      <div class="hero-content">
        <div class="profile-container">
          <img src="/images/profile.jpg" alt="${USER_DATA.name}" class="profile-img">
          <div class="status-dot-container">
            <span class="dot"></span>
          </div>
        </div>
        <div class="hero-text">
          <div class="status-badge">
            Disponible para conectar
          </div>
          <h1>¡Un placer coincidir contigo!</h1>
          <p>Soy <span class="highlight">${USER_DATA.name}</span>, ${USER_DATA.title}.</p>
        </div>
      </div>
    </header>

    <div class="bento-layout">
      <!-- High Priority Actions -->
      <button id="save-contact" class="bento-card action-card primary">
        <div class="icon">📇</div>
        <div class="card-content">
          <span class="label">Guardar Contacto</span>
          <span class="subtext">Añadir a mis contactos</span>
        </div>
      </button>
      
      <a href="${USER_DATA.linkedin}" target="_blank" class="bento-card action-card linkedin">
        <div class="icon">💼</div>
        <div class="card-content">
          <span class="label">LinkedIn</span>
          <span class="subtext">Conecta profesionalmente</span>
        </div>
      </a>

      <!-- Info Card -->
      <div class="bento-card info-card">
        <h3>🌱 Sobre mí</h3>
        <p>${USER_DATA.icebreaker}</p>
      </div>

      <!-- Secondary Links -->
      <a href="${USER_DATA.github}" target="_blank" class="bento-card action-card github">
        <div class="icon">📂</div>
        <span class="label">GitHub</span>
      </a>

      <a href="${USER_DATA.portfolio}" target="_blank" class="bento-card action-card portfolio">
        <div class="icon">🌐</div>
        <span class="label">Portfolio</span>
      </a>
    </div>

    <footer class="footer-msg">
      Escaneado via NFC / QR • 2026
    </footer>
  </div>
`

// Styles for the new bento grid layout (added temporarily to main.ts for speed or I can update style.css)
// I will update style.css instead to keep it clean.

document.querySelector('#save-contact')?.addEventListener('click', generateVCF)
