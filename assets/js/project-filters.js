for (const filters of document.querySelectorAll("[data-project-filters]")) {
    const buttons = filters.querySelectorAll("[data-project-filter]");
    const cards = filters.closest(".projects-group").querySelectorAll(".projects-card");

    filters.addEventListener("click", (event) => {
        const selected = event.target.closest("[data-project-filter]");
        if (!selected) return;

        const tag = selected.dataset.projectFilter;
        for (const card of cards) {
            const tags = (card.dataset.projectTags || "").split("|");
            card.hidden = tag !== "" && !tags.includes(tag);
        }
        for (const button of buttons) {
            button.setAttribute("aria-pressed", String(button === selected));
        }
    });

    filters.hidden = false;
}
