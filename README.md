# DrumLiber

**Nume:** _(completează aici)_
**Grupa:** _(completează aici)_
**Varianta:** _(completează aici)_

## Descriere

Pagina „DrumLiber” este un counter pentru zile de închiriere. Butoanele **+** și **−**
schimbă numărul de zile (între 1 și 30), iar pagina calculează automat totalul,
cu o reducere de 10% de la 7 zile.

## Structură

```
pdaw-js-IT-11/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Funcționalități

- Butoanele **+** și **−** modifică numărul de zile.
- Numărul nu coboară sub 1 și nu trece de 30.
- Totalul se calculează automat: 600 lei / zi.
- De la 7 zile se aplică o reducere de 10%, marcată cu o etichetă verde.
- La 30 de zile apare mesajul „Pentru mai mult de 30 de zile, sunați-ne”, iar
  butonul **+** devine gri. La 1 zi, butonul **−** devine gri.
- Butonul **Resetează** readuce numărul la 1.
- Bonus: tastele ↑ și ↓ fac același lucru ca butoanele **+** și **−**.
