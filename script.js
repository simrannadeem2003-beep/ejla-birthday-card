const surpriseBtn = document.getElementById("surpriseBtn");
const message = document.getElementById("message");
const memories = document.getElementById("memories");

surpriseBtn.addEventListener("click", function() {

    message.classList.remove("hidden");

    memories.classList.remove("hidden");

    surpriseBtn.innerHTML = "Your Surprise is Opened ❤️";

    createHearts();

    setTimeout(function() {
        memories.scrollIntoView({
            behavior: "smooth"
        });
    }, 1500);

});

function createHearts() {

    const heartContainer = document.getElementById("hearts");

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("div");

        heart.classList.add("heart");
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        heartContainer.appendChild(heart);

        setTimeout(function() {
            heart.remove();
        }, 6000);
    }
}