document.addEventListener("DOMContentLoaded", () => {
  const wheel = document.querySelector(".wheel");
  const numberRing = document.querySelector(".number-ring");
  const spinBtn = document.getElementById("spinBtn");
  const resultOverlay = document.getElementById("resultOverlay");
  const resultNumber = document.getElementById("resultNumber");
  const nextBtn = document.getElementById("nextBtn");

  const totalNumbers = 50;
  const angleStep = 360 / totalNumbers;

  let currentRotation = 0; // ángulo actual de la ruleta
  let spinning = false;

  /* --- PINTAR NÚMEROS EN UN CÍRCULO --- */
  function renderNumbers() {
    numberRing.innerHTML = "";

    const rect = numberRing.getBoundingClientRect();
    const size = rect.width;              // es un círculo
    const radius = (size / 2) * 0.82;     // 82% del radio para que no pegue al borde
    const center = size / 2;

    for (let i = 1; i <= totalNumbers; i++) {
      const angleDeg = (i - 1) * angleStep;      // 0°, 7.2°, 14.4°...
      const angleRad = (angleDeg - 90) * Math.PI / 180; // -90° = arriba

      const x = center + radius * Math.cos(angleRad);
      const y = center + radius * Math.sin(angleRad);

      const div = document.createElement("div");
      div.className = "number";
      div.textContent = i;
      div.style.left = `${x}px`;
      div.style.top = `${y}px`;

      numberRing.appendChild(div);
    }
  }

  renderNumbers();
  // Por si el usuario cambia tamaño de ventana
  window.addEventListener("resize", () => {
    renderNumbers();
    wheel.style.transform = `rotate(${currentRotation}deg)`;
  });

  /* --- GIRO CON FLECHA MARCANDO EL NÚMERO --- */
  spinBtn.addEventListener("click", () => {
    if (spinning) return;
    spinning = true;

    const randomNumber = Math.floor(Math.random() * totalNumbers) + 1;
    const angleOfNumber = (randomNumber - 1) * angleStep;

    // Ángulo actual del número respecto a la flecha (arriba)
    const baseAngle = (angleOfNumber + currentRotation) % 360;

    const extraTurns = 360 * 5; // al menos 5 vueltas completas
    const delta = extraTurns + (360 - baseAngle);

    currentRotation += delta;

    wheel.style.transition = "transform 3.6s cubic-bezier(0.23, 0.63, 0.25, 1)";
    wheel.style.transform = `rotate(${currentRotation}deg)`;

    spinBtn.textContent = "Girando...";
    spinBtn.classList.add("disabled");

    setTimeout(() => {
      resultNumber.textContent = randomNumber;
      resultOverlay.classList.add("show");

      spinBtn.textContent = "GIRAR";
      spinBtn.classList.remove("disabled");
      spinning = false;

      nextBtn.disabled = false;
      nextBtn.classList.remove("disabled");
    }, 3800);
  });

  /* --- POPUP --- */
  resultOverlay.addEventListener("click", () => {
    resultOverlay.classList.remove("show");
  });

  nextBtn.addEventListener("click", () => {
    if (nextBtn.disabled) return;
    // Volver al inicio (ruleta MONEY)
    window.location.href = "../index.html";
  });
});
