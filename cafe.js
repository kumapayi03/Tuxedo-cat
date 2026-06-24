"use strict";
const getElement = selector => document.querySelector(selector);

const products = [
    { name: "Espresso",    price: 1.95, src: "images/espresso.jpg" },
    { name: "Latte",       price: 2.95, src: "images/latte.jpg" },
    { name: "Cappuccino",  price: 3.45, src: "images/cappuccino.jpg" },
    { name: "Drip Coffee", price: 1.75, src: "images/coffee.jpg" },
    { name: "Biscotti",    price: 1.95, src: "images/biscotti.jpg" },
    { name: "Scone",       price: 2.95, src: "images/scone.jpg" }
];

const getSelectedProduct = src => products.find(p => p.src === src);

document.addEventListener("DOMContentLoaded", () => {
    let total = 0;

    const menuImages = document.querySelectorAll("#menu-list img");
    menuImages.forEach(img => {
        const original = img.getAttribute("src");
        const infoSrc = img.id;

        img.addEventListener("mouseover", () => { img.src = infoSrc; });
        img.addEventListener("mouseout",  () => { img.src = original; });

        img.addEventListener("click", (e) => {
            e.preventDefault();
            const product = getSelectedProduct(original);
            if (!product) return;

            const order = getElement("#order");
            const option = document.createElement("option");
            option.text = product.name + " - $" + product.price.toFixed(2);
            order.add(option);

            total += product.price;
            getElement("#total").textContent = "Total: $" + total.toFixed(2);
        });
    });

    getElement("#place_order").addEventListener("click", (e) => {
    e.preventDefault();
    if (getElement("#order").options.length === 0) {
        alert("Please add an item before placing your order.");
    } else {
        window.location.href = "checkout.html";
    }
});

    getElement("#clear_order").addEventListener("click", () => {
        getElement("#order").options.length = 0;
        total = 0;
        getElement("#total").textContent = "";
    });
});