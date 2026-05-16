// === 1. for...of Loop (Arrays aur Strings ke liye) ===
// Note: JavaScript mein 'for as' nahi hota, balki 'for...of' hota hai.
// Yeh seedha array ke andar se VALUES nikal kar lata hai.

let numbers = [1, 2, 3, 4, 5];
console.log("--- for...of loop ---");
for (const num of numbers) {
    console.log("Value:", num); // Typo 'conole' fixed to 'console'
}

// === 2. for...in Loop (Objects aur Array ke indexes ke liye) ===
// Agar humein values ke bajaye INDEX (ya object ki keys) chahiye hon toh for...in lagate hain.
console.log("\n--- for...in loop (Array) ---");
for (const index in numbers) {
    console.log(`Index is ${index} and Value is ${numbers[index]}`);
}

// Object par for...in lagane ka proper use-case:
let userDetails = {
    name: "Tayyab",
    age: 22
};
console.log("\n--- for...in loop (Object) ---");
for (const key in userDetails) {
    console.log(`Key: ${key} -> Value: ${userDetails[key]}`);
}

// === 3. Map Concept aur for...of ka Map par use ===
// Map bhi ek Object jaisa hota hai lekin ismein Map ki property order maintain rehti hai.

const map = new Map();
// map.set() me colon (:) nahi, balki comma (,) use hota hai as an argument separator.
map.set('key1', "Tayyab");
map.set('key2', 70);
map.set(true, "Boolean bhi key ban sakti hai!"); // Map ki power

console.log("\n--- for...of loop (Map) ---");
// Map par jab loop lagate hain toh har entry [key, value] ki form me ek array deti hai
for (const [key, value] of map) {
    console.log(`Map Key: ${key} -> Value: ${value}`);
}

// === 4. Naya Object aur for...in loop ka use ===
// Ek naya object banate hain aur us par for...in loop lagate hain
let gameCharacter = {
    name: "Mario",
    color: "Red",
    power: "Jump",
    lives: 3
};

console.log("\n--- for...in loop (Game Character Object) ---");
for (const key in gameCharacter) {
    // yahan 'key' mein object ki keys aayengi (jaise name, color)
    // aur gameCharacter[key] se unki values aayengi (jaise Mario, Red)
    console.log(`Property (Key): ${key} | Value: ${gameCharacter[key]}`);
}
  
// now the most useable loop is for each loop is 

const coding = ["js","ruby","Swift","python"]
// aik call back funtion ko pass karna hota for each ma  is call back function ka name ni hota ha 
coding.forEach((item)=>{
    console.log(item)
} )

const mycoding = [
    {
languaeName : "js",

    },
    {
languaeName : "ruby",

    },
    {
languaeName : "Swift",

    },
    {
languaeName : "python",

    }
]
mycoding.forEach((item)=>{
    console.log(item.languaeName)
} )