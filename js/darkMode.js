// Theme: saved choice wins, otherwise follow the system setting.
function storedTheme() {
	try {
		return localStorage.getItem("theme");
	} catch (e) {
		return null;
	}
}

function setTheme(theme, persist) {
	document.documentElement.setAttribute("data-theme", theme);
	if (persist) {
		try {
			localStorage.setItem("theme", theme);
		} catch (e) {}
	}
}

// Cross-fade the whole page between themes (timing in site.css).
// Switches instantly for reduced motion or browsers without View Transitions.
function fadeToTheme(theme, persist) {
	const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (!document.startViewTransition || reduceMotion) {
		setTheme(theme, persist);
		return;
	}
	document.startViewTransition(() => setTheme(theme, persist));
}

function initTheme() {
	const saved = storedTheme();
	const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
	setTheme(saved || (prefersDark ? "dark" : "light"), false);
}

document.addEventListener("DOMContentLoaded", () => {
	initTheme();

	const toggleButton = document.getElementById("darkModeToggle");
	if (toggleButton) {
		toggleButton.addEventListener("click", () => {
			const current = document.documentElement.getAttribute("data-theme") || "light";
			fadeToTheme(current === "light" ? "dark" : "light", true);
		});
	}

	window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
		if (!storedTheme()) fadeToTheme(e.matches ? "dark" : "light", false);
	});

	// Mobile menu
	const menuButton = document.querySelector(".nav-toggle");
	const navMenu = document.querySelector(".nav-menu");
	if (!menuButton || !navMenu) return;

	const setOpen = (open) => {
		navMenu.classList.toggle("is-open", open);
		menuButton.setAttribute("aria-expanded", String(open));
		menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
	};

	menuButton.addEventListener("click", (e) => {
		e.stopPropagation();
		setOpen(!navMenu.classList.contains("is-open"));
	});
	navMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
	document.addEventListener("click", (e) => {
		if (!navMenu.contains(e.target) && !menuButton.contains(e.target)) setOpen(false);
	});
	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape") setOpen(false);
	});
});
