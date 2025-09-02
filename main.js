const menuBtn = document.getElementById("menu__btn");
const menu = document.getElementById("menu__container");
const menuIcon = document.getElementById("menu__img");
const menuArrow = document.querySelectorAll("#menu button");
const solutionMenu = document.getElementById("solution__container");
const smcontent = document.getElementById("solution__menu");
const subMenuBackbtn = document.querySelector("#solution__menu .back__btn");
const menu_li = document.querySelectorAll(".menu li");
const nav__action = document.querySelectorAll(".nav__actions button");

nav__action[0].addEventListener("click", () => {
  nav__action[0].classList.toggle("is-active");
});

nav__action[1].addEventListener("click", () => {
  nav__action[1].classList.toggle("is-active");
});

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("is-open");
  menu.scrollTop = 0;
  const is_menu_open = menu.classList.contains("is-open");

  if (is_menu_open) {
    menuIcon.src = "./pictures/close-fill.svg";
    menuBtn.style.backgroundColor = "var(--secondary-color)";
  } else {
    menuIcon.src = "./pictures/menu-3-line.svg";
    menuBtn.style.backgroundColor = "";

    if (solutionMenu.classList.contains("is-active")) {
      solutionMenu.classList.remove("is-active");
    }
  }
});


menuArrow.forEach((arrow) => {
  arrow.addEventListener("click", (e) => {
    e.stopPropagation(); 
    solutionMenu.classList.add("is-active");
    smcontent.scrollTop = 0;
  });
});

  menu_li.forEach((li) => {
    li.addEventListener("click", (e) => {
      if (e.target.closest("a")) e.preventDefault();

      const alreadyActive = li.classList.contains("is-active");

      menu_li.forEach((x) => x.classList.remove("is-active"));

      if (alreadyActive) {
      
        solutionMenu.classList.remove("is-active");
      } else {
    
        li.classList.add("is-active");
        solutionMenu.classList.add("is-active");
        solutionMenu.scrollTop = 0;

      }
    });
  });

subMenuBackbtn.addEventListener("click", () => {
  solutionMenu.classList.remove("is-active");
  solutionMenu.scrollTop = 0;
  menu.scrollTop = 0;
});
