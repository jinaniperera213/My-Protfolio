const themeBtn = document.getElementById("theme-toggle");
const root =document.documentElement;

const savedTheme = localStorage.getItem("theme");
if(savedTheme) {
    root.setAttribute("data-theme",savedTheme);
    themeBtn.textContent = savedTheme === "dark" ? "☀️" :"🌙";
}

themeBtn.addEventListener("click",()=>{
    const isDark = root.getAttribute("data-theme") === "dark";
    const newTheme = isDark ? "light" : "dark";

    root.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme); 
     themeBtn.textContent = newTheme === "dark" ? "☀️" : "🌙";
});

const GITHUB_USERNAME ="jinaniperera213";
const repoList = document.getElementById("repo-list");

async function loadRepos() {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
    );

    if (!response.ok) {
      throw new Error("User not found");
    }

    const repos = await response.json();
    repoList.innerHTML = "";

    if (repos.length === 0) {
      repoList.innerHTML = "<p>No repositories found.</p>";
      return;
    }

    repos.forEach((repo) => {
      const card = document.createElement("article");
      card.className = "repo-card";
      card.tabIndex = 0;
      card.innerHTML = `
        <h3>${repo.name}</h3>
        <p>${repo.description || "No description provided."}</p>
        <p><small>⭐ ${repo.stargazers_count} | ${repo.language || "N/A"}</small></p>
      `;

      card.addEventListener("click", () => openModal(repo));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter") openModal(repo);
      });
      repoList.appendChild(card);
    });
} catch (error) {
    repoList.innerHTML = "<p>Could not load projects. Check your GitHub username.</p>";
    console.error(error);
  }
}

loadRepos();

const modal = document.getElementById("modal");
const modalTitle = document.getElementsById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalLink = document.getElementById("modal-link");
const modalClose = document.getElementById("modal-close");

function openModel(repo) {
    modalTitle.textContent = repo.name;
    modalDesc.textContent = repo.description || "No description provided.";
    modalLink.href = repo.html_url;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    modalClose.focus();
}
function  closeModel() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
}
modalClose.addEventListener("click",closeModal);

modal.addEventListener("click", (e) =>{
    if (e.target == modal) closeModal();
});

document.addEventListener("keydown",(e) =>{
    if (e.key === "Escape") closeModal();
});
