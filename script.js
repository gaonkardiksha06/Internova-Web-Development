const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", event => {
    if (event.target.matches("a")) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

// Opportunity objects stored in an array; used to dynamically render the DOM.
const opportunities = [
    { id: 1, title: "Frontend Developer Intern", category: "Technology", location: "Remote", company: "Northstar Labs", type: "Internship", mark: "N", markClass: "" },
    { id: 2, title: "Junior UX Designer", category: "Design", location: "Bengaluru", company: "Loop Studio", type: "Full-time", mark: "L", markClass: "coral" },
    { id: 3, title: "Marketing Analyst", category: "Business", location: "Mumbai", company: "Acme Retail", type: "Internship", mark: "A", markClass: "green" },
    { id: 4, title: "Data Science Intern", category: "Technology", location: "Remote", company: "Vertex Analytics", type: "Internship", mark: "V", markClass: "" }
];

const savedIds = new Set();
const jobGrid = document.querySelector("#job-grid");
const searchStatus = document.querySelector("#search-status");
const filters = document.querySelectorAll(".filter");
let activeCategory = "All";

function createOpportunityCard(opportunity) {
    const card = document.createElement("article");
    card.className = "job-card";
    card.innerHTML = `
        <div class="company-mark ${opportunity.markClass}">${opportunity.mark}</div>
        <div>
            <span class="job-type">${opportunity.type}</span>
            <h3>${opportunity.title}</h3>
            <p>${opportunity.company} · ${opportunity.location}</p>
        </div>
        <button class="save-job" type="button" aria-pressed="${savedIds.has(opportunity.id)}"
            data-id="${opportunity.id}">${savedIds.has(opportunity.id) ? "Saved" : "Save"}</button>
    `;
    return card;
}

function filterJobs(category = "All", keyword = "", location = "") {
    const normalizedKeyword = keyword.trim().toLowerCase();
    const visible = opportunities.filter(opportunity => {
        const categoryMatches = category === "All" || opportunity.category === category;
        const keywordMatches = !normalizedKeyword ||
            `${opportunity.title} ${opportunity.company}`.toLowerCase().includes(normalizedKeyword);
        const locationMatches = !location || opportunity.location === location;
        return categoryMatches && keywordMatches && locationMatches;
    });

    jobGrid.replaceChildren(...visible.map(createOpportunityCard));
    searchStatus.textContent = visible.length
        ? `${visible.length} ${visible.length === 1 ? "opportunity" : "opportunities"} shown`
        : "No opportunities match these filters.";
}

filters.forEach(filter => {
    filter.addEventListener("click", () => {
        activeCategory = filter.dataset.category;
        filters.forEach(item => item.classList.remove("active"));
        filter.classList.add("active");
        filterJobs(activeCategory);
    });
});

document.querySelector("#job-search").addEventListener("submit", event => {
    event.preventDefault();
    const keyword = document.querySelector("#search-keyword").value;
    const location = document.querySelector("#search-location").value;
    activeCategory = "All";
    filters.forEach(item => item.classList.toggle("active", item.dataset.category === "All"));
    filterJobs("All", keyword, location);
});

jobGrid.addEventListener("click", event => {
    const button = event.target.closest(".save-job");
    if (!button) return;
    const id = Number(button.dataset.id);
    if (savedIds.has(id)) savedIds.delete(id);
    else savedIds.add(id);
    button.setAttribute("aria-pressed", String(savedIds.has(id)));
    button.textContent = savedIds.has(id) ? "Saved" : "Save";
});

document.querySelector("#application-form").addEventListener("submit", event => {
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

filterJobs();
