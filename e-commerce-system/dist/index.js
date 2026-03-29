"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Product_js_1 = require("./models/Product.js");
const apiService_js_1 = require("./services/apiService.js");
const errorHandler_js_1 = require("./utils/errorHandler.js");
async function main() {
    try {
        const productsData = await (0, apiService_js_1.fetchProducts)();
        const products = productsData.slice(0, 5).map((item) => {
            return new Product_js_1.Product(item.id, item.title, item.description, item.price, item.discountPercentage, item.category);
        });
        products.forEach((product) => product.displayDetails());
    }
    catch (error) {
        (0, errorHandler_js_1.handleError)(error);
    }
}
main();
