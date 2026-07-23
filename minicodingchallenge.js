let price = 200;
let quantity = 3;
let discount = 10; // Discount percentage

let totalPrice = price * quantity;
let discountAmount = (totalPrice * discount) / 100;
let finalPrice = totalPrice - discountAmount;

console.log("Total Price:", totalPrice);
console.log("Discount Amount:", discountAmount);
console.log("Final Price after Discount:", finalPrice);