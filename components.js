async function loadComponent(id, file) {
  const response = await fetch(file);
  const content = await response.text();
  document.getElementById(id).innerHTML = content;


  if (id === "navbar") {
    initNavbar();  
  }
}

window.onload = () => {
  loadComponent("navbar", "navbar.html");
  loadComponent("footer", "footer.html");
};


function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('menu');

  if (hamburger && menu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      menu.classList.toggle('active');
    });

    const menuLinks = menu.querySelectorAll('a');
    menuLinks.forEach(link => {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        menu.classList.remove('active');
      });
    });
  }
}
