// 1. let & const
let cart = ["Shoes", "T-shirt"];
cart = [...cart, "Discount Code: SALE10"];
console.log(cart);

const fixedCart = ["Shoes", "T-shirt"];
fixedCart.push("Hat");
console.log(fixedCart);

// 2. Arrow Functions
const calculateTax = (price) => price + price * 0.15;
console.log(calculateTax(100));
console.log(calculateTax(250));
console.log(calculateTax(500));

// 3. Template Literals
function studentGrade(name, grade) {
  console.log(`Student ${name} has scored ${grade}% in the final exam.`);
}
studentGrade("Nouran", 95);

// 4. Default Parameters
function applyDiscount(price, discount = 0.1) {
  return price - price * discount;
}
console.log(applyDiscount(200));
console.log(applyDiscount(200, 0.2));

// 5. Destructuring
const book = { title: "Book", author: "John Doe", price: 200 };
const { title, price } = book;
console.log(`The book "${title}" costs ${price} EGP.`);

// 6. Spread Operator
const arr1 = ["Math", "English"];
const arr2 = ["Science", "History"];
const subjects = [...arr1, ...arr2, "PE"];
console.log(subjects);

// 7. Rest Parameters
function maxNumber(...nums) {
  return Math.max(...nums);
}
console.log(maxNumber(5, 10, 3, 20, 15));

// 8. Enhanced Object Literals
const student = {
  name: "Omar",
  grade: "A",
  introduce() {
    console.log(`Hi, I'm ${this.name} and my grade is ${this.grade}`);
  }
};
student.introduce();

// 9. Classes
class BankAccount {
  constructor(balance = 0) {
    this.balance = balance;
  }
  deposit(amount) {
    this.balance += amount;
    console.log(`Deposited ${amount}. Balance: ${this.balance}`);
  }
  withdraw(amount)
