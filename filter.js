// === Filter aur Map Concepts ===

// 1. FILTER: Yeh array ke andar elements ko check karta hai (condition true/false). 
// Jo condition pass karte hain sirf unka ek naya array return karta hai.
// Note: forEach loop kuch return nahi karta, jabke filter aur map dono naya array return karte hain.

const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Implicit return (baghair curly braces aur return keyword ke)
const filteredNums = myNums.filter((num) => num > 5);
console.log("Filtered Numbers (> 5):", filteredNums);

// Explicit return (jab hum {} use karte hain toh return likhna laazmi hota hai)
const evenNums = myNums.filter((num) => {
    return num % 2 === 0;
});
console.log("Even Numbers:", evenNums);

// === 2. MAP Concept ===
// MAP: Yeh har element par operation (jaise multiply, add) apply karta hai aur transformed values ka naya array return karta hai.

const multipliedNums = myNums.map((num) => num * 10);
console.log("Mapped Numbers (* 10):", multipliedNums);

// === 3. Chaining (Map aur Filter ko milana) ===
// Hum ek sath multiple map aur filter bhi laga sakte hain (isko chaining kehte hain):
const chainedResult = myNums
    .map((num) => num * 10)       // Step 1: Sabko 10 se multiply kiya [10, 20, 30...]
    .map((num) => num + 1)        // Step 2: Sab mein 1 add kiya [11, 21, 31...]
    .filter((num) => num >= 40);  // Step 3: Sirf wo rakhe jo 40 ya us se bare hain

console.log("Chained Result:", chainedResult);

// === 4. REDUCE Concept ===
// REDUCE: Yeh array ke tamam elements par ek operation laga kar un sab ko ek "Single Value" mein badal deta hai.
// Aam tor par hum isko arrays ki values ka Total (Sum) nikalne ke liye use karte hain.

const myNumbers = [1, 2, 3, 4];

// Example 1: Normal Function ke sath samajhne ke liye
const totalSum = myNumbers.reduce(function (accumulator, currentValue) {
    console.log(`Accumulator: ${accumulator}, CurrentValue: ${currentValue}`);
    return accumulator + currentValue;
}, 0); // Yahan jo '0' hai wo accumulator ki initial (shuruwati) value hoti hai.
console.log("Total Sum:", totalSum);

// Example 2: Arrow Function ke sath (Professional tareeqa - Shorthand)
const shortSum = myNumbers.reduce((acc, curr) => acc + curr, 0);
console.log("Total Sum (Arrow):", shortSum);

// === 5. Practical Example (Shopping Cart) ===
// E-commerce websites par cart ka total bill nikalne ke liye reduce sab se zyada use hota hai.
const shoppingCart = [
    { itemName: "JavaScript Course", price: 2999 },
    { itemName: "Python Course", price: 999 },
    { itemName: "React Course", price: 4999 }
];

const priceToPay = shoppingCart.reduce((acc, item) => acc + item.price, 0);
console.log("Aapka Total Bill Hai: Rs.", priceToPay);
