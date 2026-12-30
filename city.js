// SDV503 Assignment 3 
// Calculates vehicle rental, optional services, discount and change.
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const names = ["Small Car", "Sedan", "SUV", "Luxury Car", "Van", "GPS Navigation", "Child Seat", "Insurance"];
const prices = [45, 60, 85, 120, 100, 10, 8, 15];
let qty = [0, 0, 0, 0, 0, 0, 0, 0];
let days = 0;

function ask(i) {      // Ask 5 vehicle quantities + rental days, then 3 services
  if (i === 9) { printReceipt(); return; }
  if (i < 5) {
    rl.question("How many " + names[i] + "s? ", (a) => { qty[i] = Number(a); ask(i + 1); });
  } else if (i === 5) {
    rl.question("How many days do you want to rent? ", (a) => { days = Number(a); ask(i + 1); });
  } else {
    let k = i - 1;
    rl.question("Do you want " + names[k] + "? (1=Yes, 0=No): ", (a) => { qty[k] = Number(a); ask(i + 1); });
  }
}

function calculateDiscount(vehicleTotal) {      //F Discount = $30 if vehicle rental total >= $300, else $0.
  if (vehicleTotal >= 300) {
    return 30;
  }
  return 0;
}

function printReceipt() {          //Calculate totals, print the detailed receipt.
  let vehicleTotal = 0;
  let serviceTotal = 0;
  console.log("===== CITYDRIVE RENTAL RECEIPT =====");
  for (let i = 0; i < 8; i++) {
    if (i === 5) { console.log("Additional Services:"); }
    if (i < 5) {
      let cost = qty[i] * prices[i] * days;
      vehicleTotal = vehicleTotal + cost;
      console.log(names[i] + ": " + qty[i] + " x $" + prices[i] + " x " + days + " days = $" + cost);
    } else {
      let cost = qty[i] * prices[i];
      serviceTotal = serviceTotal + cost;
      console.log(names[i] + ": $" + cost);
    }
  }
  let discount = calculateDiscount(vehicleTotal);
  let finalAmount = vehicleTotal + serviceTotal - discount;
  console.log("-----------------------------------");
  console.log("Vehicle rental total: $" + vehicleTotal);
  console.log("Additional services: $" + serviceTotal);
  console.log("Discount: $" + discount);
  console.log("Final amount: $" + finalAmount);
  console.log("-----------------------------------");
  askPayment(finalAmount);
}
 function askPayment(finalAmount) {          //If payment < final amount, ask again; else print change and close.
  rl.question("Enter payment amount: $", (a) => {
    let payment = Number(a);
    if (payment < finalAmount) {
      console.log("Insufficient payment. Please enter another amount.");
      askPayment(finalAmount);
    } else {
      console.log("Payment received: $" + payment);
      console.log("Change: $" + (payment - finalAmount));
      console.log("Thank you for choosing CityDrive!");
      rl.close();
    }
  });
}
ask(0);
console.log("Have a nice trip!")
console.log("Have a nice trip!");
rl.close();