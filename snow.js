(function () {
  // 1. Inject CSS automatically (no common CSS file needed)
  const style = document.createElement("style");
  style.innerHTML = `
    #xmas-snow-container {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none; /* Lets users click buttons underneath */
      z-index: 99999;
      overflow: hidden;
    }
    .xmas-flake {
      position: absolute;
      top: -10%;
      user-select: none;
      animation-name: xmas-fall, xmas-sway;
      animation-timing-function: linear, ease-in-out;
      animation-iteration-count: infinite, infinite;
    }
    @keyframes xmas-fall {
      0% { top: -10%; }
      100% { top: 105%; }
    }
    @keyframes xmas-sway {
      0%, 100% { transform: translateX(0px); }
      50% { transform: translateX(35px); }
    }
  `;
  document.head.appendChild(style);

  // 2. Create snow container
  const container = document.createElement("div");
  container.id = "xmas-snow-container";
  document.body.appendChild(container);

  // 3. Generate snowflakes & subtle Christmas icons
  const symbols = ["❄", "❅", "❆", "•", "✨"];
  const colors = ["#ffffff", "#e0f7fa", "#ffd700"];
  const flakeCount = 45; // Increase for heavier snow

  for (let i = 0; i < flakeCount; i++) {
    const flake = document.createElement("div");
    flake.className = "xmas-flake";
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    flake.style.color = colors[Math.floor(Math.random() * colors.length)];
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = Math.random() * 14 + 10 + "px";
    flake.style.opacity = Math.random() * 0.6 + 0.4;
    flake.style.animationDuration = `${Math.random() * 6 + 6}s, ${Math.random() * 3 + 2}s`;
    flake.style.animationDelay = `${Math.random() * 5}s, ${Math.random() * 2}s`;
    container.appendChild(flake);
  }
})();
