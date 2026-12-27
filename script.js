// Select hamburger button
const menuToggle = document.querySelector("#menu-toggle");

// Select navigation menu
const navLinks = document.querySelector("#nav-links");

// Add click event
menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("open");

});

const navItems = document.querySelectorAll("#nav-links a");

navItems.forEach(function(item) {
    item.addEventListener("click", function() {
        navLinks.classList.remove("open");
    });
});



// =================================
// PROJECT DATA
// =================================

const projects = [

    {
        title: "Student Management System",
        description: "A student management application to organize and manage student information.",
        tags: ["JavaScript"],
        link: "#"
    },

    {
        title: "Personal Portfolio",
        description: "A personal portfolio website created using HTML and CSS.",
        tags: ["HTML/CSS"],
        link: "#"
    },

    {
        title: "AI Cybersecurity Platform",
        description: "An academic project focused on AI-assisted cybersecurity incident response.",
        tags: ["JavaScript"],
        link: "#"
    }

];

// =================================
// DISPLAY PROJECT CARDS
// =================================

const projectContainer = document.querySelector("#project-container");

function renderProjects(projectList) {

    projectContainer.innerHTML = "";

    projectList.forEach(function(project) {

        const card = `
            <div class="project-card">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <a href="${project.link}" target="_blank">
                    View Project
                </a>

            </div>
        `;

        projectContainer.innerHTML += card;

    });

}

// Display all projects initially
renderProjects(projects);


const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const selectedFilter = button.dataset.filter;

        if (selectedFilter === "All") {
            renderProjects(projects);
        } else {
            const filteredProjects = projects.filter(function(project) {
                return project.tags.includes(selectedFilter);
            });

            renderProjects(filteredProjects);
        }

        // Update active button
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
    });
});

const navLinksList = document.querySelectorAll("#nav-links a");

navLinksList.forEach(function(link) {
    link.addEventListener("click", function() {

        navLinksList.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

// GITHUB API - LOAD REPOSITORIES

async function loadRepos() {

    const repoContainer = document.getElementById("repo-container");

    repoContainer.innerHTML = "<p>Loading repositories...</p>";

    try {

        const response = await fetch(
            "https://api.github.com/users/sathvikkumarshanigarapu-afk/repos"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch repositories");
        }

        const repos = await response.json();

        // Sort repositories by recently updated
        repos.sort((a, b) =>
            new Date(b.updated_at) - new Date(a.updated_at)
        );

        // Clear loading message
        repoContainer.innerHTML = "";

        if (repos.length === 0) {
            repoContainer.innerHTML = "<p>No public repositories found.</p>";
            return;
        }

        // Display repository cards
        repos.forEach(repo => {

            const repoCard = document.createElement("div");
            repoCard.classList.add("repo-card");

            repoCard.innerHTML = `
                <h3>${repo.name}</h3>

                <p>
                    ${repo.description || "No description yet"}
                </p>

                <div class="repo-info">
                    <span>💻 ${repo.language || "Not specified"}</span>
                    <span>⭐ ${repo.stargazers_count}</span>
                </div>

                <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
                    View Repository →
                </a>
            `;

            repoContainer.appendChild(repoCard);

        });

    } catch (error) {

        repoContainer.innerHTML =
            "<p>Sorry! Unable to load GitHub repositories. Please try again later.</p>";

        console.error("GitHub API Error:", error);

    }
}

// Call function when page loads
loadRepos();

// DARK MODE FUNCTIONALITY

const themeToggle = document.getElementById("theme-toggle");

// Apply saved theme when page loads
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️ Light Mode";
}

// Toggle between dark and light mode
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }

});
// CONTACT FORM VALIDATION
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("contactName");
    const email = document.getElementById("contactEmail");
    const message = document.getElementById("contactMessage");
    const status = document.getElementById("formStatus");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const fields = [
        [name, "nameError",
            name.value.trim() ? "" : "Please enter your name."],
        [email, "emailError",
            emailPattern.test(email.value.trim())
                ? "" : "Please enter a valid email address."],
        [message, "messageError",
            message.value.trim().length >= 20
                ? "" : "Please enter at least 20 characters."]
    ];

    let firstInvalid = null;
    status.textContent = "";

    fields.forEach(function ([field, errorId, error]) {
        document.getElementById(errorId).textContent = error;
        field.setAttribute("aria-invalid", String(Boolean(error)));

        if (error && !firstInvalid) {
            firstInvalid = field;
        }
    });

    if (firstInvalid) {
        firstInvalid.focus();
        return;
    }

    contactForm.reset();
    status.textContent = "Success! Your form passed validation (demo only).";
});