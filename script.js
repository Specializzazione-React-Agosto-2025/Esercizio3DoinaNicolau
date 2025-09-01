// JS Asincrono: 
// Prendere gli elementi
let first_number = document.getElementById('first_number');
let second_number = document.getElementById('second_number');
let countdown_el = document.getElementById('countdown');
let christmas_el = document.getElementById('christmas');

// Funzione timer generico
const create_timer = (max, el, speed) => {
    let counter = 0;
    let interval = setInterval(() => {
        if (counter < max) {
            counter++;
            el.innerText = counter;
        } else {
            clearInterval(interval);
        }
    }, speed);
};

// IntersectionObserver
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (entry.target.id === "first_number") {
        create_timer(50, entry.target, 100);
      }
      if (entry.target.id === "second_number") {
        create_timer(100, entry.target, 50);
      }
      observer.unobserve(entry.target);
    }
  });
});

observer.observe(first_number);
observer.observe(second_number);

// Countdown normale
const countdown = (n, el, speed) => {
    let counter = n;
    let interval = setInterval(() => {
        if (counter > 0) {
            el.innerText = counter;
            counter--;
        } else {
            el.innerText = "Tempo scaduto!";
            clearInterval(interval);
        }
    }, speed);
};

countdown(10, countdown_el, 1000);

// Countdown di Natale
const Christmas = new Date('2025-12-25T00:00:00');
let christmas_interval = setInterval(() => {
    const now = new Date();
    const diff = Christmas - now;

    if (diff <= 0) {
        christmas_el.innerText = "Buon Natale!";
        clearInterval(christmas_interval);
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    christmas_el.innerText = `Mancano ${days} giorni, ${hours} ore, ${minutes} minuti, ${seconds} secondi`;
}, 1000);

 