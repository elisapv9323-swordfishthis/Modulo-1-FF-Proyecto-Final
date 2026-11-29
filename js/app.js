const navbar = document.querySelector(".navbar");
const toggleBtn = document.querySelector(".navbar__toggle");
const navLinks = document.querySelectorAll(".navbar__links a");

if (navbar && toggleBtn) {

    toggleBtn.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("is-open");

        toggleBtn.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        toggleBtn.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú"
        );
    });


    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navbar.classList.remove("is-open");

            toggleBtn.setAttribute(
                "aria-expanded",
                "false"
            );

            toggleBtn.setAttribute(
                "aria-label",
                "Abrir menú"
            );
        });

    });


    window.addEventListener("resize", () => {

        if (window.innerWidth >= 768) {

            navbar.classList.remove("is-open");

            toggleBtn.setAttribute(
                "aria-expanded",
                "false"
            );

            toggleBtn.setAttribute(
                "aria-label",
                "Abrir menú"
            );
        }

    });

}