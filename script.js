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

// ----- Week 3: dark mode -----
const themeButton = document.querySelector(".theme-toggle");

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

// Use the theme saved last time, or light if there is none
let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("theme") || "light";
} catch (error) {
  console.warn("Could not read the saved theme");
}
applyTheme(savedTheme);

themeButton.addEventListener("click", () => {
  const theme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    console.warn("Could not save the theme");
  }
});

// ----- Week 3: live GitHub repos -----
const REPOS_URL = "https://api.github.com/users/Naveen-M17/repos?per_page=100";
const repoList = document.querySelector("#repo-list");
const languageFilter = document.querySelector("#language-filter");
let repos = [];

// Create an element and give it some text
function makeElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function renderRepos(list) {
  repoList.innerHTML = ""; // removes "Loading..." or the old cards

  if (list.length === 0) {
    repoList.appendChild(makeElement("p", "No public repositories to show yet."));
    return;
  }

  list.forEach((repo) => {
    const card = makeElement("article", "");
    card.className = "card";

    const link = makeElement("a", "View repo");
    link.href = repo.html_url;

    card.append(
      makeElement("h3", repo.name),
      makeElement("p", repo.description || "No description yet"),
      makeElement("p", `${repo.language || "No language"} · ★ ${repo.stargazers_count}`),
      link
    );
    repoList.appendChild(card);
  });
}

// Add one dropdown option for each different language
function fillLanguages() {
  const languages = new Set(repos.map((repo) => repo.language).filter(Boolean));
  languages.forEach((language) => {
    languageFilter.appendChild(makeElement("option", language));
  });
}

async function loadRepos() {
  try {
    const response = await fetch(REPOS_URL);
    if (!response.ok) {
      throw new Error(`GitHub replied with status ${response.status}`);
    }
    repos = await response.json();
    // Most recently updated first
    repos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
    fillLanguages();
    renderRepos(repos);
  } catch (error) {
    console.warn(error);
    repoList.innerHTML = "";
    repoList.appendChild(makeElement("p", "Sorry, the repositories could not be loaded. Please try again later."));
  }
}

languageFilter.addEventListener("change", () => {
  const language = languageFilter.value;
  renderRepos(language === "All" ? repos : repos.filter((repo) => repo.language === language));
});

loadRepos();
