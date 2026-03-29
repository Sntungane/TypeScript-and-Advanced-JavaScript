import { calculateDiscount } from "../utils/discountCalculator.js";
import { calculateTax } from "../utils/taxCalculator.js";

export class Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  category: string;

  constructor(
    id: number,
    title: string,
    description: string,
    price: number,
    discountPercentage: number,
    category: string
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.price = price;
    this.discountPercentage = discountPercentage;
    this.category = category;
  }

  displayDetails(): void {
    const discount = calculateDiscount(this.price, this.discountPercentage);
    const finalPrice = this.getPriceWithDiscount();
    const tax = calculateTax(finalPrice, this.category);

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

  getPriceWithDiscount(): number {
    const discount = calculateDiscount(this.price, this.discountPercentage);
    return Number((this.price - discount).toFixed(2));
  }
}