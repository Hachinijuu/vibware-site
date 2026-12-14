// app gallery: cycles through data-images; stays static with one image
document.querySelectorAll(".app-gallery").forEach((gallery) => {
  const srcs = (gallery.dataset.images || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (srcs.length < 2) return;

  const alt = gallery.querySelector("img")?.alt || "";
  gallery.innerHTML = "";

  const imgs = srcs.map((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    if (i > 0) img.classList.add("is-hidden");
    gallery.appendChild(img);
    return img;
  });

  let current = 0;
  setInterval(() => {
    imgs[current].classList.add("is-hidden");
    current = (current + 1) % imgs.length;
    imgs[current].classList.remove("is-hidden");
  }, 3000);
});
