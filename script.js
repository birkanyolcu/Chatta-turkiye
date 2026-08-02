document.addEventListener("DOMContentLoaded", function () {

    const kartlar = document.querySelectorAll(".card");

    kartlar.forEach((kart, index) => {

        kart.style.opacity = "0";
        kart.style.transform = "translateY(30px)";

        setTimeout(() => {
            kart.style.transition = "0.6s";
            kart.style.opacity = "1";
            kart.style.transform = "translateY(0)";
        }, 300 * (index + 1));

    });

});