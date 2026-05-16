// === Numbers aur Unke Methods ===

const score  = 400 // Yeh ek simple (primitive) number define kiya gaya hai
const balance = new Number(100) // Yeh explicitly Number ka ek Object banaya gaya hai

console.log(score) // Normal output: 400
console.log(balance) // Object output: [Number: 100]

// toString() pehle number ko string (text) mein convert karta hai, phir .length us text ke characters ginta hai (Jaise "100" ki length 3 hai).
console.log(balance.toString().length) 

// toFixed(2) decimal (ashariya) ke baad fix 2 digits lagata hai. Jaise output hoga 100.00 (E-commerce websites mein price show karne ke liye bohat use hota hai).
console.log(balance.toFixed(2)) 

// toPrecision() total numbers ko round off karne aur significant digits set karne ke liye hota hai. Agar (2) denge 100 pe, toh yeh exponential '1.0e+2' dega kyun ke yeh shuru ke sirf 2 digits ko precise karega. 
console.log(balance.toPrecision(2))
 console.log(balance.toLocaleString('en-US'))


 // === Maths (Mathematics) ===

 console.log(Math) // Math ek built-in object hai jisme bohat si properties aur methods hote hain
 
 console.log(Math.abs(-4)) // abs (absolute): Yeh negative (-) value ko positive (+) mein badal deta hai. (Output: 4)
 console.log(Math.round(4.6)) // round: Decimal ke hisaab se round off karta hai. (.5 ya us se bara ho to agla number dega). (Output: 5)
 console.log(Math.ceil(4.2)) // ceil (chhat): Yeh hamesha upar wala number dega beshak point ke baad kuch bhi ho. (Output: 5)
 console.log(Math.floor(4.9)) // floor (farash): Yeh hamesha neechay wala (lowest) number dega point hata kar. (Output: 4)
 
 console.log(Math.min(4, 90, 3, 8)) // min: Sab se choti value dhoondne ke liye. (Output: 3)
 console.log(Math.max(4, 90, 3, 8)) // max: Sab se bari value dhoondne ke liye. (Output: 90)
 
 // === Math.random() aur Custom Ranges ===
 
 // Math.random() hamesha 0 aur 1 ke darmiyan koi random decimal number deta hai (jaise 0.234)
 console.log(Math.random())
 console.log(Math.random() * 10) // 0 se 9 ke darmiyan random number dega lekin decimal ke sath
 console.log(Math.floor(Math.random() * 10) + 1) // 1 se 10 ke darmiyan exact random number dega bina decimal ke
 
 // --- 10 aur 20 ke darmiyan Random Number Generate karna ---
 const min = 10;
 const max = 20;
 
 // Formula: Math.floor(Math.random() * (max - min + 1)) + min
 // Yeh formula aapko 'min' aur 'max' (10 se 20) ke darmiyan random number dega, jisme 10 aur 20 bhi shamil hain
 const randomInRange = Math.floor(Math.random() * (max - min + 1)) + min;
 console.log(`Random number between ${min} and ${max}:`, randomInRange);
