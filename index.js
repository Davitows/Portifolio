

const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

// Tenta carregar o tema salvo no localStorage
if (localStorage.getItem('darkMode') === 'true') {
    body.classList.add('dark-mode');
    darkModeToggle.checked = true;
}

darkModeToggle.addEventListener('change', () => {
    if (darkModeToggle.checked) {
        body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'true'); // Salva a preferência
    } else {
        body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'false'); // Salva a preferência
    }
});