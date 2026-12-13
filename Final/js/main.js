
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

const meta = pages[page];

renderHead(createMetadata(meta.title, meta.description, meta.robots));

render("#site-header", createHeader(page));
render("#site-footer", createFooter(siteName));

for(let i = 0; i < products.length; i++){
    render(`#shop-card-${i}`, createCard(products.at(i).label, products.at(i).href, products.at(i).img));
}