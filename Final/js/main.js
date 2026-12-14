
const page = document.body.dataset.page;

const pages = {
    home: {
        title: "Home",
        description: "Explore the history of handheld gaming.",
        robots: "index, follow"
    },
    about: {
        title: "About",
        description: "Learn about Historic Handhelds.",
        robots: "index, follow"
    },
    shop: {
        title: "Shop",
        description: "Browse our handheld collection.",
        robots: "index, follow"
    },
    contacts: {
        title: "Contact",
        description: "Get in touch with Historic Handhelds.",
        robots: "index, follow"
    }
};

const productPages = {
    game_gear: {
        title: "Game Gear",
        description: "The Sega Game Gear",
        robots: "noindex, nofollow"
    },
    game_boy: {
        title: "Game Boy",
        description: "The Nintendo Game Boy",
        robots: "noindex, nofollow"
    },
    atari_lynx: {
        title: "Atari Lynx",
        description: "The Atari Lynx Handheld Console",
        robots: "noindex, nofollow"
    }
}

if (page === "game_gear" || page === "game_boy" || page === "atari_lynx") {
    render("#site-header", createProductHeader(page));

    const meta = productPages[page];
    renderHead(createMetadata(meta.title, meta.description, meta.robots));
}
else {
    render("#site-header", createHeader(page));

    const meta = pages[page];
    renderHead(createMetadata(meta.title, meta.description, meta.robots));
}

 render("#site-footer", createFooter(siteName));

for (let i = 0; i < products.length; i++) {
    render(`#shop-card-${i}`, createCard(products.at(i).label, products.at(i).href, products.at(i).img, products.at(i).price));
}