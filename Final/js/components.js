
// Each component is a function that returns HTML as a string.

const siteName = "Historic Handhelds";

const navLinks = [
    { label: "About", href: "about.html", page: "about" },
    { label: "Shop", href: "shop.html", page: "shop" },
    { label: "Contact", href: "contact.html", page: "contacts" }
];

function escapeAttribute(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;");
}

function createMetadata(title, description, robots = "index, nofollow") {
    const fullTitle = `${title} | ${siteName}`;

    return `
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="robots" content="${escapeAttribute(robots)}">
        <meta name="description" content="${escapeAttribute(description)}">
        <title>${escapeAttribute(fullTitle)}</title>
    `;
}

function createHeader(currentPage) {
    const links = navLinks.map(link => {
        const current = link.page === currentPage ? 'aria-current="page"' : "";

        return `
            <li>
                <a href="${link.href}" ${current}>
                    ${link.label}
                </a>
            </li>
        `;
    }).join("");
    return `
        <a class="logo" href="index.html">${siteName}</a>
        <nav>
            <menu>
                ${links}
            </menu>
        </nav>
    `;
}

function createFooter(name, year = new Date().getFullYear()) {
    return `
        <p>&copy; ${year} ${name}. All rights reserved.</p>
        <p>64 Something Road East</p>
    `;
}

function render(selector, html) {
    const element = document.querySelector(selector);

    if (!element) {
        console.warn(`Could not find ${selector} on this webpage.`);
        return;
    }

    element.innerHTML = html;
}

function renderHead(html) {
    document.head.insertAdjacentHTML("afterbegin", html);
}
