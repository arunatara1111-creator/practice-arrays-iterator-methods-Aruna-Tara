
const favoriteCities = ["Chennai", "Tirupati", "Ofallon", "Irving", "Bangalore"];
favoriteCities.forEach(function(city) {
  console.log(city.toUpperCase());
});

// Expected output in the console:
//CHENNAI
//TIRUPATI
//OFALLON
//IRVING
//BANGALORE

let numbers=[1,2,3,4,5];
let squares=numbers.map((num)=>num*num);
console.log("Squares of numbers are:" + squares);
//Expected output:-
//Squares of numbers are:1,4,9,16,25

let scores=[85, 42, 90, 75, 30, 100];
let highScores=scores.filter((score)=>score>=80);
console.log(highScores);
//Expected output:-
//(3) [85, 90, 100]

let favoriteFood=["Briyani","lemon rice","pizza","Ice cream","pasta"];
let firstLongFood=favoriteFood.find((food)=>food.length > 4);
let firstLongFoodIndex=favoriteFood.findIndex((food)=>food.length > 4);
console.log(firstLongFood);
console.log(firstLongFoodIndex);
//Expected output:-
//Briyani
//0

let temperatures=[53,58,61,65,70];
let hasHotDay=temperatures.some(temp=>temp>90);
let allWarm=temperatures.every(temp=>temp>50);
console.log([hasHotDay,allWarm]);
//Expected output:-
//(2) [false, true]

let budget=100;
let prices=[25,35,20,15];
let remainingBudget = prices.reduce((total,price)=>total-price,budget);
if(remainingBudget>=0)
    console.log("It is in budget.");
else
console.log("It is not in budget.");
//Expected output:-
//It is in budget.