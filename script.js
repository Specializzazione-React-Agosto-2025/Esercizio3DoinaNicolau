// Prendere gli elementi
// let first_number = document.getElementById('first_number');
// let second_number = document.getElementById('second_number');
// let countdown_el = document.getElementById('countdown');
// let christmas_el = document.getElementById('chrismas');

// // Funzione timer generico
// const create_timer = (max, el, speed) => {
//     let counter = 0;
//     let interval = setInterval(() => {
//         if (counter < max) {
//             counter++;
//             el.innerText = counter;
//         } else {
//             clearInterval(interval);
//         }
//     }, speed);
// };

// // IntersectionObserver
// const observer = new IntersectionObserver(entries => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       if (entry.target.id === "first_number") create_timer(50, entry.target, 100);
//       if (entry.target.id === "second_number") create_timer(100, entry.target, 50);
//       observer.unobserve(entry.target);
//     }
//   });
// });

// observer.observe(first_number);
// observer.observe(second_number);

// // Countdown normale
// const countdown = (n, el, speed) => {
//     let counter = n;
//     let interval = setInterval(() => {
//         if (counter > 0) {
//             el.innerText = counter;
//             counter--;
//         } else {
//             el.innerText = "Tempo scaduto!";
//             clearInterval(interval);
//         }
//     }, speed);
// };

// countdown(10, countdown_el, 1000);

// // Countdown di Natale
// const christmasDate = new Date('2025-12-25T00:00:00');
// let christmas_interval = setInterval(() => {
//     const now = new Date();
//     const diff = christmasDate - now;

//     if (diff <= 0) {
//         christmas_el.innerText = "Buon Natale!";
//         clearInterval(christmas_interval);
//         return;
//     }

//     const days = Math.floor(diff / (1000 * 60 * 60 * 24));
//     const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//     const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
//     const seconds = Math.floor((diff % (1000 * 60)) / 1000);

//     christmas_el.innerText = `Mancano ${days} giorni, ${hours} ore, ${minutes} minuti, ${seconds} secondi`;
// }, 1000);

// Fetch API con async/await

document.addEventListener("DOMContentLoaded", () => {
  const loadBtn = document.getElementById("loadBtn");
  const postArea = document.getElementById("posts");
  const loader = document.getElementById("customLoader");

  loadBtn.addEventListener("click", () => {
    postArea.innerHTML = "";

    // Mostro il loader
    loader.classList.add("visible");

    setTimeout(async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!response.ok) throw new Error("Errore nel caricamento dei post");

        const data = await response.json();

        data.slice(0, 10).forEach(post => {
          const card = document.createElement("div");
          card.classList.add("post-card");
          card.innerHTML = `<h3>${post.title}</h3><p>${post.body}</p>`;
          postArea.appendChild(card);
        });

      } catch (err) {
        postArea.innerHTML = `<p style="color:red;">${err.message}</p>`;
      } finally {
        // Nascondo il loader
        loader.classList.remove("visible");
      }
    }, 3000);
  });
});