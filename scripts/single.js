// single page: cover animates by default; click the cover or PAUSE/PLAY to toggle
document.querySelectorAll(".single").forEach((single) => {
  const cover = single.querySelector(".single-cover");
  const toggle = single.querySelector(".single-toggle");
  const gif = single.querySelector(".gif");
  const gifSrc = gif.src;

  const setPaused = (paused) => {
    single.classList.toggle("is-paused", paused);
    toggle.textContent = paused ? "PLAY" : "PAUSE";
    cover.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
    // restart the gif from the top when unpausing
    if (!paused) { gif.src = ""; gif.src = gifSrc; }
  };

  const flip = () => setPaused(!single.classList.contains("is-paused"));
  cover.addEventListener("click", flip);
  toggle.addEventListener("click", flip);
});
