(() => {
    const page = document.querySelector(".blog-page");
    const layout = page.querySelector(".blog-layout");
    const toggle = page.querySelector(".blog-sidebar-toggle");
    const label = toggle.querySelector("[data-sidebar-label]");
    const panel = page.querySelector("#blog-sidebar");
    const handle = page.querySelector(".blog-sidebar-resize");
    const widthKey = "blog-sidebar-width";
    const collapsedKey = "blog-sidebar-collapsed";
    const minWidth = 224;
    const maxWidth = 480;
    const defaultWidth = 304;

    function readPreference(key, legacyKey) {
        try {
            return localStorage.getItem(key) ?? localStorage.getItem(legacyKey);
        } catch {
            return null;
        }
    }

    function savePreference(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch {
            // The sidebar still works when storage is unavailable.
        }
    }

    const storedWidth = Number(readPreference(widthKey, "right-sidebar-width"));
    let width = Number.isFinite(storedWidth) && storedWidth > 0
        ? Math.min(maxWidth, Math.max(minWidth, storedWidth))
        : defaultWidth;
    let desktopOpen = readPreference(collapsedKey, "right-sidebar-collapsed") !== "true";
    let mobileOpen = false;
    let docked = false;
    let drag = null;

    function availableWidth() {
        return Math.min(maxWidth, Math.floor(page.clientWidth * 0.36));
    }

    function resizeTo(value) {
        width = Math.round(Math.max(minWidth, Math.min(availableWidth(), value)));
        updateWidth();
    }

    function updateWidth() {
        page.style.setProperty("--blog-sidebar-preferred", width + "px");
        handle.setAttribute("aria-valuemin", minWidth);
        handle.setAttribute("aria-valuemax", availableWidth());
        handle.setAttribute("aria-valuenow", Math.min(width, availableWidth()));
    }

    function finishDrag() {
        if (!drag) return;
        const { pointerId } = drag;
        drag = null;
        document.body.classList.remove("blog-resizing");
        if (handle.hasPointerCapture(pointerId)) handle.releasePointerCapture(pointerId);
        savePreference(widthKey, width);
    }

    function render() {
        const open = docked ? desktopOpen : mobileOpen;
        if (!open || !docked) finishDrag();
        if ((!open && panel.contains(document.activeElement)) ||
            ((!open || !docked) && document.activeElement === handle)) {
            toggle.focus();
        }
        page.dataset.sidebarOpen = String(open);
        panel.inert = !open;
        handle.hidden = !docked || !open;
        toggle.setAttribute("aria-expanded", String(open));
        label.textContent = open ? toggle.dataset.closeLabel : toggle.dataset.openLabel;
        if (docked) updateWidth();
    }

    function syncWidth() {
        docked = getComputedStyle(layout).getPropertyValue("--blog-sidebar-docked").trim() === "1";
        render();
    }

    function setOpen(open) {
        if (docked) {
            desktopOpen = open;
            savePreference(collapsedKey, !open);
        } else {
            mobileOpen = open;
        }
        render();
    }

    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    page.querySelector(".blog-year-nav")?.addEventListener("click", (event) => {
        if (!docked && event.target.closest('a[href^="#posts-"]')) setOpen(false);
    });
    page.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true" &&
            (event.target === toggle || event.target === handle || panel.contains(event.target))) {
            setOpen(false);
        }
    });

    handle.addEventListener("pointerdown", (event) => {
        if (!event.isPrimary || event.button !== 0) return;
        event.preventDefault();
        drag = { pointerId: event.pointerId, x: event.clientX, width: panel.offsetWidth };
        handle.setPointerCapture(event.pointerId);
        document.body.classList.add("blog-resizing");
    });
    handle.addEventListener("pointermove", (event) => {
        if (drag?.pointerId === event.pointerId) resizeTo(drag.width + drag.x - event.clientX);
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
        handle.addEventListener(type, (event) => {
            if (drag?.pointerId === event.pointerId) finishDrag();
        });
    }
    handle.addEventListener("keydown", (event) => {
        const currentWidth = panel.offsetWidth;
        const targetWidths = {
            ArrowLeft: currentWidth + 16,
            ArrowRight: currentWidth - 16,
            Home: minWidth,
            End: availableWidth()
        };
        if (!Object.hasOwn(targetWidths, event.key)) return;
        event.preventDefault();
        resizeTo(targetWidths[event.key]);
        savePreference(widthKey, width);
    });

    toggle.hidden = false;
    syncWidth();
    new ResizeObserver(syncWidth).observe(page);
})();
