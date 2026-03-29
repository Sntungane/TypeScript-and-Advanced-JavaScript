"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchProducts = fetchProducts;
const errorHandler_js_1 = require("../utils/errorHandler.js");
async function fetchProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
            throw new errorHandler_js_1.AppError("Failed to fetch products from API");
        }
        const data = await response.json();
        return data.products;
    }
    catch (error) {
        throw error;
    }
}
