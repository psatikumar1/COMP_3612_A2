import { ViewManager } from "./viewManager.js";
import * as EventListeners from "./eventListeners.js";
import { createCard } from "./browse.js";
import { fetchData, fetchProduct } from "./dataFetcher.js";

document.addEventListener("DOMContentLoaded", init);

async function init() {
    const views = new ViewManager({
        home: { id: "#home", title: "COMP3612 Store" },
        browse: { id: "#browse", title: "COMP3612 - Browse Products" },
        category: { id: "#category", title: "COMP3612 - Shop by Category" },
        cart: { id: "#cart", title: "COMP3612 - Shopping Cart"}
    });

    EventListeners.installHeaderEventListeners(views);
    EventListeners.installCartEventListeners();
    EventListeners.installCategoryEventListeners();
    EventListeners.installHomeProductEventListeners();
    const data = await fetchData();
    showFeaturedProducts(data);

}

function showFeaturedProducts(products) {
    const featuredProductsContainer = document.querySelector("#featured-product-cards");
    const featuredIDs = [2, 7, 13, 170, 193];
    for (const id of featuredIDs) {
        const product = getProduct(products, id);
        const card = createCard(product);
        card.className = "product-card w-70 h-max flex flex-col items-center bg-white rounded-xl p-3 shadow-sm hover:-translate-y-1 hover:shadow-lg";
        featuredProductsContainer.appendChild(card);
    }
}

function getProduct(products, id) {
    const product = products.find(product => product.id === id); 
    return product ? product : null;
}
// function init() {
//     // Install Static Listeners
//     EventListeners.installHeaderEventListeners();
//     EventListeners.installCartEventListeners();
//     EventListeners.installHomeProductEventListeners();
//     EventListeners.installCategoryEventListeners();
//     let accordions = EventListeners.installBrowseAccordionEventListeners();
//     const data = EventListeners.installDataFetcher();
// }