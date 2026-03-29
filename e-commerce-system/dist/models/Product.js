"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
const discountCalculator_js_1 = require("../utils/discountCalculator.js");
const taxCalculator_js_1 = require("../utils/taxCalculator.js");
class Product {
    constructor(id, title, description, price, discountPercentage, category) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.price = price;
        this.discountPercentage = discountPercentage;
        this.category = category;
    }
    displayDetails() {
        const discount = (0, discountCalculator_js_1.calculateDiscount)(this.price, this.discountPercentage);
        const finalPrice = this.getPriceWithDiscount();
        const tax = (0, taxCalculator_js_1.calculateTax)(finalPrice, this.category);
        console.log(`
ID: ${this.id}
Title: ${this.title}
Description: ${this.description}
Category: ${this.category}
Original Price: $${this.price}
Discount: $${discount}
Price After Discount: $${finalPrice}
Tax: $${tax}
    `);
    }
    getPriceWithDiscount() {
        const discount = (0, discountCalculator_js_1.calculateDiscount)(this.price, this.discountPercentage);
        return Number((this.price - discount).toFixed(2));
    }
}
exports.Product = Product;
