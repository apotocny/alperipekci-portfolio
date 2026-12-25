
// ========================================
// PORTFOLYO V2.0 - NAVİGASYON
// ========================================

const navbar = document.querySelector(".navbar");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = navMenu.querySelectorAll("a");
const backToTop = document.getElementById("back-to-top");

// MENÜYÜ AÇMA VE KAPATMA

function setMenu(open) {

    menuToggle.classList.toggle("active", open);

    navMenu.hidden = !open;

    menuToggle.setAttribute("aria-expanded", String(open));

    menuToggle.setAttribute(
        "aria-label",
        open ? "Menüyü kapat" : "Menüyü aç"
    );

}

// HAMBURGER BUTONUNA TIKLAMA

menuToggle.addEventListener("click", () => {

    setMenu(navMenu.hidden);

});

// BAĞLANTIYA TIKLANDIĞINDA MENÜYÜ KAPAT

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        setMenu(false);
        menuToggle.focus({ preventScroll: true });

    });

});

// MENÜ DIŞINA TIKLANDIĞINDA KAPAT

document.addEventListener("click", event => {

    if (!navMenu.hidden && !navbar.contains(event.target)) {

        const focusInside = navMenu.contains(document.activeElement);

        setMenu(false);

        if (focusInside) {
            menuToggle.focus({ preventScroll: true });
        }

    }

});

// ESC TUŞUYLA MENÜYÜ KAPAT

document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !navMenu.hidden) {

        setMenu(false);

        menuToggle.focus({ preventScroll: true });

    }

});

// KLAVYEYLE MENÜ DIŞINA ÇIKILDIĞINDA KAPAT

navbar.addEventListener("focusout", event => {

    if (!navMenu.hidden &&
        !navbar.contains(event.relatedTarget)) {

        setMenu(false);

    }

});

// ========================================
// YUKARI ÇIK BUTONU
// ========================================

function updateBackToTop() {

    backToTop.hidden = window.scrollY <= 300;

}

window.addEventListener("scroll", updateBackToTop, {
    passive: true
});

// SAYFANIN BAŞINA DÖN

backToTop.addEventListener("click", () => {

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    document.querySelector(".logo").focus({
        preventScroll: true
    });

    window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "instant" : "smooth"
    });

});

// BAŞLANGIÇ DURUMU

setMenu(false);
updateBackToTop();
