import './style.css';

// Subtle mouse-responsive background movement
const shapes = document.querySelectorAll('.shape');

let mouseX = 0;
let mouseY = 0;

window.addEventListener('pointermove', (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2;

    shapes.forEach((shape, index) => {
        const intensity = (index + 1) * 8;

        shape.style.marginLeft = `${mouseX * intensity}px`;
        shape.style.marginTop = `${mouseY * intensity}px`;
    });
});

const modal = document.querySelector("#project-modal");
const closeButton = document.querySelector(".modal-close");

closeButton.addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.close();
    }
});