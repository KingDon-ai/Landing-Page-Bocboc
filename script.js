
let pictures = [
    "images/slide1.jpe",
    "images/slide2.jpe",
    "images/slide3.jpe",
    "images/slide4.jpe",
];

let current = 0;       
let paused = false;     

let slide = document.getElementById("slide");
let prev = document.getElementById("prev");
let next = document.getElementById("next");
let hero = document.getElementById("home");


function showPicture() {
    slide.style.display = "block";   
    slide.src = pictures[current];
}

function goNext() {
    current++;
    if (current >= pictures.length) {
        current = 0;                 
    }
    showPicture();
}

function goPrev() {
    current--;
    if (current < 0) {
        current = pictures.length - 1;   
    }
    showPicture();
}

next.addEventListener("click", goNext);
prev.addEventListener("click", goPrev);


hero.addEventListener("mouseenter", function () { paused = true; });
hero.addEventListener("mouseleave", function () { paused = false; });


/* ---------- skill cards: fill the progress bar on hover / focus ---------- */
let skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach(function (card) {
    let percent = card.dataset.percent;   // from data-percent in the HTML
    let level = card.dataset.level;       // from data-level in the HTML
    let bar = card.querySelector(".skill-progress");

    // write the numbers and level text once, so you only edit them in one place
    card.querySelector(".skill-percent").textContent = percent + "%";
    card.querySelector(".skill-level").textContent = level.toUpperCase();

    function fillBar()  { bar.style.width = percent + "%"; }
    function emptyBar() { bar.style.width = "0%"; }

    card.addEventListener("mouseenter", fillBar);
    card.addEventListener("focusin", fillBar);
    card.addEventListener("mouseleave", emptyBar);
    card.addEventListener("focusout", emptyBar);
});
