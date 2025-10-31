document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".items-count h1").forEach(counter => {
    let target = +counter.textContent;
    let count = 0;

    let step = Math.ceil(target / 50); // bigger step = faster
    let interval = setInterval(() => {
      count += step;
      if (count >= target) {
        counter.textContent = target;
        clearInterval(interval);
      } else {
        counter.textContent = count;
      }
    }, 40); // speed of update (ms)
  });
});
