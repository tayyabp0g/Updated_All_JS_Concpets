// === Objects in Depth (Symbols, Functions, this) ===

// 1. Symbol define karna (Interview ke liye important)
const mySym = Symbol("key1")

// Object literals
let obj = {
    name: "Tayyab",
    "full name": "Muhammad Tayyab", // Aise keys ko sirf ["full name"] se access kar sakte hain
    [mySym]: "mykey1", // Symbol ko as a key use karne ka sahi tareeqa (Square brackets zaroori hain)
    roll_no: 20,
    age: 18
}

// === Object ki properties ko access karna ===
console.log(obj.name) // Dot notation (Aam tareeqa)
console.log(obj["age"]) // Bracket notation (Professional tareeqa)
console.log(obj["full name"]) // String key ko bracket se hi access karna parta hai
console.log(obj[mySym]) // Symbol ko bracket se access karna (baghair quotes ke)

// === Values update karna ===
obj.name = "Ali"
console.log("Updated Object:", obj)

// Object.freeze(obj) // Agar isko uncomment kar diya toh object "lock" ho jayega, phir koi values change nahi ho sakengi

// === Object mein Function (Method) add karna aur 'this' ka use ===

// Simple greeting function
obj.greeting = function() {
    console.log("Hello JS User!");
}

// 'this' keyword ka istemal (this ka matlab hai "yehi object jiske andar main hoon")
obj.greetingTwo = function() {
    console.log(`Hello JS User, my name is ${this.name} and my age is ${this.age}`);
}

// Functions ko call karna
console.log(obj.greeting());
console.log(obj.greetingTwo());


