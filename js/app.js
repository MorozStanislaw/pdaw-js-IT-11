// Constante
const ZILE_MIN = 1;
const ZILE_MAX = 30;
const PRET_PE_ZI = 600;

// Variabila care tine numarul curent de zile
let zile = 1;

// Elementele din pagina
const numarZile = document.getElementById('numarZile');
const totalPret = document.getElementById('totalPret');
const etichetaReducere = document.getElementById('etichetaReducere');
const mesajMaxim = document.getElementById('mesajMaxim');
const butonPlus = document.getElementById('butonPlus');
const butonMinus = document.getElementById('butonMinus');
const butonReseteaza = document.getElementById('butonReseteaza');

function actualizeazaPagina() {
  // afiseaza numarul de zile
  numarZile.textContent = zile;

  // calculeaza totalul
  let total = zile * PRET_PE_ZI;
  const areReducere = zile >= 7;

  if (areReducere) {
    total = total - total * 0.1;
    etichetaReducere.style.display = 'inline-block';
  } else {
    etichetaReducere.style.display = 'none';
  }

  totalPret.textContent = total + ' lei';

  // mesajul de maximum
  if (zile === ZILE_MAX) {
    mesajMaxim.style.display = 'block';
  } else {
    mesajMaxim.style.display = 'none';
  }

  // culoarea butoanelor la minim / maxim
  if (zile === ZILE_MIN) {
    butonMinus.classList.add('gri');
  } else {
    butonMinus.classList.remove('gri');
  }

  if (zile === ZILE_MAX) {
    butonPlus.classList.add('gri');
  } else {
    butonPlus.classList.remove('gri');
  }
}

function creste() {
  if (zile < ZILE_MAX) {
    zile = zile + 1;
    actualizeazaPagina();
  }
}

function scade() {
  if (zile > ZILE_MIN) {
    zile = zile - 1;
    actualizeazaPagina();
  }
}

function reseteaza() {
  zile = ZILE_MIN;
  actualizeazaPagina();
}

butonPlus.addEventListener('click', creste);
butonMinus.addEventListener('click', scade);
butonReseteaza.addEventListener('click', reseteaza);

// Bonus: sagetile sus / jos fac acelasi lucru ca butoanele + si -
document.addEventListener('keydown', function (event) {
  if (event.key === 'ArrowUp') {
    creste();
  } else if (event.key === 'ArrowDown') {
    scade();
  }
});

// starea initiala a paginii
actualizeazaPagina();

