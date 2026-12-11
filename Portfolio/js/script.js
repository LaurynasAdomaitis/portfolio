
const themeToggle = document.getElementById("theme-toggle");
const themeStorageKey = "la-portfolio-theme";
let savedTheme;

try {
    savedTheme = localStorage.getItem(themeStorageKey);
} catch {

}

function applyTheme(theme) {
    document.documentElement.dataset.bsTheme = theme;
    const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
}

applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
    const theme = document.documentElement.dataset.bsTheme === "dark" ? "light" : "dark";
    applyTheme(theme);
    try {
        localStorage.setItem(themeStorageKey, theme);
    } catch {
        // The current page keeps the selected theme without storage
    }
});

const filters = document.querySelector(".project-filters");
const filterButtons = filters.querySelectorAll("[data-filter]");
const projects = document.querySelectorAll("[data-year]");
const projectStatus = document.getElementById("project-status");

function filterProjects(selectedButton) {
    const year = selectedButton.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((button) => {
        const selected = button === selectedButton;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    projects.forEach((project) => {
        const visible = year === "all" || project.dataset.year === year;
        project.hidden = !visible;
        if (visible) visibleCount++;
    });

    const label = visibleCount === 1 ? "project" : "projects";
    projectStatus.textContent = year === "all"
        ? `${visibleCount} ${label}`
        : `${visibleCount} ${label} for Year ${year}`;
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => filterProjects(button));
});
filters.hidden = false;
filterProjects(filterButtons[0]);

const navigation = document.getElementById("navigation");
const compactNavigation = window.matchMedia("(max-width: 959px)");
if (compactNavigation.matches && window.bootstrap) {
    navigation.classList.remove("show");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
}

navigation.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => {
        if (compactNavigation.matches && navigation.classList.contains("show")) {
            window.bootstrap?.Collapse.getOrCreateInstance(navigation, { toggle: false }).hide();
        }
    });
});
