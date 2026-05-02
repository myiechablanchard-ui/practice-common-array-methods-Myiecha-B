let drinks = ["Cofee", "Smoothie", "Latte"];
let pastries = ["Bagel", "Tart", "Danish"];


console.log(drinks.length);
console.log(pastries.length);

console.log(drinks[1], pastries[0]);
console.log(pastries[1], drinks[2]);
console.log(drinks[0], pastries[2]);

let order = 1;
console.log(drinks[order]);
console.log(pastries[order]);

for (let i = 0; i < drinks.length; i++) {
    console.log(drinks[i]);
}

drinks.push("Tea");
pastries.push("Cake Dougnut");

console.log(drinks.length);
console.log(pastries.length);