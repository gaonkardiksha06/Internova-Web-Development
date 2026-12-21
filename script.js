const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

const filters = document.querySelectorAll(".filter");
const jobCards = document.querySelectorAll(".job-card");
const searchStatus = document.querySelector("#search-status");

function filterJobs(category = "All", keyword = "", location = "") {
    let visibleCount = 0;
    jobCards.forEach((card) => {
        const categoryMatches = category === "All" || card.dataset.category === category;
        const keywordMatches = !keyword || card.dataset.title.toLowerCase().includes(keyword.toLower());
        const locationMatches = !location || card.dataset.location === location;
        const visible = categoryMatches && keywordMatches && locationMatches;
        card.classList.toggle("hidden", !visible);
        if (visible) visibleCount++;
    });
    searchStatus.textContent = visibleCount
        ? `${visibleCount} ${visibleCount === 1 ? "opportunity" : "opportunities"} shown`
        : "No opportunities match these filters.";
}

filters.forEach((filter) => {
    filter.addEventListener("click", () => {
        filters.forEach((item) => item.classList.remove("active"));
        filter.classList.add("active");
        filterJobs(filter.dataset.category);
    });
});

document.querySelector("#job-search").addEventListener("submit", (event) => {
    event.preventDefault();
    const keyword = document.querySelector("#search-keyword").value.trim();
    const location = document.querySelector("#search-location").value;
    filters.forEach((item) => item.classList.toggle("active", item.dataset.category === "All"));
    filterJobs("All", keyword, location);
});

document.querySelectorAll(".save-job").forEach((button) => {
    button.addEventListener("click", () => {
        const isSaved = button.getAttribute("aria-pressed") === "true";
        button.setAttribute("aria-pressed", String(!isSaved));
        button.textContent = isSaved ? "Save" : "Saved";
    });
});

document.querySelector("#application-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const message = document.querySelector("#form-message");
    if (!form.checkValidity()) {
        message.style.color = "#b42318";
        message.textContent = "Please complete all required fields with valid details.";
        form.reportValidity();
        return;
    }
    message.style.color = "#24784f";
    message.textContent = `Thank you, ${form.elements.name.value}! Your interest has been recorded.`;
    form.reset();
});
