console.log("script.js is running");

// To add a project, add one more object to this array
const projects = [
  {
    title: "Portfolio Page",
    description: "A responsive one-page portfolio built with HTML, CSS and JavaScript.",
    tags: ["HTML/CSS", "JavaScript"],
    link: "https://github.com/Naveen-M17/portfolio"
  },
  {
    title: "To-Do List",
    description: "A simple app to add and tick off daily tasks.",
    tags: ["JavaScript"],
    link: "#"
  },
  {
    title: "Calculator",
    description: "A basic calculator for everyday sums.",
    tags: ["JavaScript"],
    link: "#"
  }
];

const container = document.querySelector(".cards");
const nav = document.querySelector("nav");
const menuButton = document.querySelector(".menu-toggle");
const filterButtons = document.querySelectorAll(".filter");

// Build one card for each project in the list
function renderProjects(list) {
  container.innerHTML = list.map((project) => `
    <article class="card">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <p class="tags">${project.tags.join(" · ")}</p>
      <a href="${project.link}">${project.link === "#" ? "Coming soon" : "View project"}</a>
    </article>
  `).join("");
}

// Show only the projects that have the clicked tag
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const tag = button.dataset.tag;
    renderProjects(tag === "All" ? projects : projects.filter((p) => p.tags.includes(tag)));

    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
  });
});

// Open and close the mobile menu
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Close the menu when a nav link is clicked
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

renderProjects(projects);
