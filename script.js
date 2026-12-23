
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

