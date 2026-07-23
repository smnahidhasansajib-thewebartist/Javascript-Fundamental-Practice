let productName = "Laptop";
let price = 15;
let quantity = 4;
let taxPercentage = 5; // Tax percentage

let totalPrice = price * quantity;
let taxAmount = (totalPrice * taxPercentage) / 100;
let finalPrice = totalPrice + taxAmount;

console.log("----Shopping Cart Summary----");
console.log("Product Name:", productName);
console.log("Price per Unit:", price);
console.log("Quantity:", quantity);
console.log("Subtotal:", totalPrice);
console.log("Tax (" + taxPercentage + "%):", taxAmount);
console.log("Final Price:", finalPrice);
console.log("------------------------------");
