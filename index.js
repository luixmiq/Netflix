const htmlElement = document.documentElement;
const themeToggleButton = document.getElementById('themeToggle');
const storedTheme = localStorage.getItem('themePreference');

const updateThemeButton = (theme) => {
  if (!themeToggleButton) return;

  if (theme === 'light') {
    themeToggleButton.textContent = '🌙';
    themeToggleButton.setAttribute('aria-label', 'Modo claro ativo; clique para mudar para modo escuro');
  } else {
    themeToggleButton.textContent = '☀️';
    themeToggleButton.setAttribute('aria-label', 'Modo escuro ativo; clique para mudar para modo claro');
  }
};

const applyTheme = (theme) => {
  if (theme === 'light') {
    htmlElement.classList.add('light-theme');
  } else {
    htmlElement.classList.remove('light-theme');
  }
  localStorage.setItem('themePreference', theme);
  updateThemeButton(theme);
};

const initializeTheme = () => {
  const initialTheme = storedTheme === 'light' ? 'light' : 'dark';
  applyTheme(initialTheme);
};

const bindThemeToggle = () => {
  if (!themeToggleButton) return;

  themeToggleButton.addEventListener('click', () => {
    const nextTheme = htmlElement.classList.contains('light-theme') ? 'dark' : 'light';
    applyTheme(nextTheme);
  });
};

const bindProfileSelection = () => {
  const profileLinks = document.querySelectorAll('.profile');

  profileLinks.forEach(link => {
    link.addEventListener('click', () => {
      const profileName = link.querySelector('figcaption')?.textContent?.trim();
      const profileImage = link.querySelector('img')?.src;

      if (profileName) {
        localStorage.setItem('perfilAtivoNome', profileName);
      }

      if (profileImage) {
        localStorage.setItem('perfilAtivoImagem', profileImage);
      }
    });
  });
};

if (themeToggleButton) {
  initializeTheme();
  bindThemeToggle();
  bindProfileSelection();
} else {
  console.warn('Elemento #themeToggle não encontrado: modo claro/escuro não inicializado.');
}

