// === TRUTHY AUR FALSY VALUES ===

// JavaScript mein jab bhi hum if-else chalate hain, toh JS har data ko automatically 
// ya toh "true" samajhta hai ya "false". Is concept ko Truthy aur Falsy kehte hain.

// 1. FALSY VALUES (Sirf yeh 7 values hamesha 'false' mani jati hain)
// -> false, 0, -0, BigInt 0n, "" (khali string), null, undefined, NaN

let userEmail = ""; // Empty string (Falsy)
if (userEmail) {
    console.log("Email mil gayi!");
} else {
    console.log("1. Falsy Check: Email nahi mili kyun ke string khali (Falsy) hai.");
}

// 2. TRUTHY VALUES (Falsy ke ilawa baki dunya ki har cheez Truthy hai)
// Interview favorites (yeh sab Truthy hain kyun ke in mein kuch na kuch majood hai): 
// -> "0", "false", " ", [], {}, function(){}

let stringZero = "0"; // String ke andar 0 hai (Truthy)
if (stringZero) {
    console.log("2. Truthy Check: Yeh if chal gaya kyun ke '0' string ke andar hai.");
}

// 3. Khali Array [] aur Khali Object {} ko check karne ka Pro tareeqa
// Kyun ke khali array aur khali object dono Truthy hote hain, hum inhein aisay check karte hain:

let emptyArray = [];
if (emptyArray.length === 0) {
    console.log("3. Array Check: Array bilkul khali hai (length 0 hai).");
}

let emptyObject = {};
if (Object.keys(emptyObject).length === 0) {
    console.log("4. Object Check: Object bilkul khali hai (keys ki length 0 hai).");
}

// === Bonus: Nullish Coalescing Operator (??) ===
// Yeh operator sirf aur sirf 'null' aur 'undefined' par focus karta hai.
// Agar pehli value null/undefined ho to dusri le lo, warna pehli hi chalao.
let serverResponse = null;
let fallbackValue = serverResponse ?? "System Error: Default Value";
console.log("5. Nullish Operator:", fallbackValue);

// === Advanced: Logical AND (&&) aur OR (||) ka Truthy/Falsy ke     sath use ===

// Logical OR (||) hamesha pehli TRUTHY value dhoondta hai aur wahi return karta hai.
let val1 = "" || "Tayyab" || "Ali"; // "" falsy hai, "Tayyab" truthy hai, to "Tayyab" answer hoga.
console.log("6. Logical OR Check:", val1);

// Logical AND (&&) hamesha pehli FALSY value dhoondta hai aur wahi return karta hai.
let val2 = "Hello" && 0 && "World"; // "Hello" truthy hai, 0 falsy hai, to 0 answer hoga.
console.log("7. Logical AND Check:", val2);
