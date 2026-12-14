
// Each component is a function that returns HTML as a string.

const siteName = "Historic Handhelds";

const navLinks = [
    { label: "About", href: "about.html", page: "about" },
    { label: "Shop", href: "shop.html", page: "shop" },
    { label: "Contact", href: "contact.html", page: "contacts" }
];

const productNavLinks = [
    { label: "About", href: "../about.html", page: "about" },
    { label: "Shop", href: "../shop.html", page: "shop" },
    { label: "Contact", href: "../contact.html", page: "contacts" }
];


const products = [
    {label:"Game Boy", href:"./products/game-boy.html", img: "./img/Game-Boy.png",  price: 95.99},
    {label:"Game Gear", href:"./products/game-gear.html", img: "./img/Sega-Game-Gear.png",  price: 125.99},
    {label:"Atari Lynx", href:"./products/atari-lynx.html", img: "./img/Atari-Lynx.png", price: 155.99}
]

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

function createProductHeader(currentPage) {
    const links = productNavLinks.map(link => {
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
        <a class="logo" href="../index.html">${siteName}</a>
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
        <p> 44°18'00.0"N 79°39'00.0"W</p>
    `;
}

function createCard(label, href, img, price){
    return `
            <img src="${img}" class="card-img">
            <a class="card-header" href="${href}">${label}</a>
            <p class="card-price"><span class="before-price">${price}</span> <span class="sale-price bold-text">${(price/2).toFixed(2)}</span></p>
    `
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
