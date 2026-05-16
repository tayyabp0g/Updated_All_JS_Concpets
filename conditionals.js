// === JavaScript Conditional Statements ===

// 1. Simple 'if' statement
// Agar condition true (sach) hogi, toh sirf tabhi block ke andar ka code chalega.
let age = 20;
if (age >= 18) {
    console.log("1. Simple if: Aap vote daal sakte hain kyun ke aapki age 18 ya us se zyada hai.");
}

// 2. 'if...else' statement
// Agar 'if' wali condition false ho jaye, toh automatically 'else' wala hissa chal jata hai.
let isRaining = false;
if (isRaining) {
    console.log("2. if...else: Baarish ho rahi hai, Chhatri (Umbrella) le kar jao.");
} else {
    console.log("2. if...else: Mausam saaf hai, aaram se jao.");
}

// 3. 'else if' statement (Multiple Conditions)
// Jab humein ek se zyada situations check karni hon (Jaise Grading system)
let score = 85;
if (score >= 90) {
    console.log("3. else if: Aapka Grade A+ hai.");
} else if (score >= 80) {
    console.log("3. else if: Aapka Grade A hai.");
} else if (score >= 70) {
    console.log("3. else if: Aapka Grade B hai.");
} else {
    console.log("3. else if: Aap Fail hain.");
}

// 4. Nested 'if...else' (Condition ke andar Condition)
// Ek bari condition pass ho jaye toh uske andar mazeed details check karna.
let userLoggedIn = true;
let hasPremiumAccount = false;

if (userLoggedIn) {
    console.log("4. Nested if: Welcome to Dashboard! Aap login ho chuke hain.");
    
    // Yeh if...else bahar wale 'if' ke andar hai (Nested)
    if (hasPremiumAccount) {
        console.log("   -> Aap saari premium movies dekh sakte hain.");
    } else {
        console.log("   -> Premium movies dekhne ke liye subscription buy karein.");
    }
} else {
    console.log("4. Nested if: Pehle account mein Login karein.");
}

// === Pro Tip: Ternary Operator ===
// Chote 'if...else' ko ek line mein likhne ka modern (shorthand) tareeqa:
// Format: (Condition) ? "Agar True Hoga" : "Agar False Hoga"
let bill = 500;
let discount = (bill > 400) ? "Bonus: 10% Discount milega" : "Bonus: Koi discount nahi";
console.log(discount);

// === TRUTHY AUR FALSY VALUES ===

// JavaScript mein jab bhi hum if-else chalate hain, toh JS har data ko automatically 
// ya toh "true" samajhta hai ya "false". Is concept ko Truthy aur Falsy kehte hain.

// 1. FALSY VALUES (Sirf yeh 7 values hamesha 'false' mani jati hain)
// -> false, 0, -0, BigInt 0n, "" (khali string), null, undefined, NaN

let userEmail = ""; // Empty string (Falsy)
if (userEmail) {
    console.log("Email mil gayi!");
} else {
    console.log("5. Falsy Check: Email nahi mili kyun ke string khali (Falsy) hai.");
}

// 2. TRUTHY VALUES (Falsy ke ilawa baki dunya ki har cheez Truthy hai)
// Interview favorites (yeh sab Truthy hain kyun ke in mein kuch na kuch majood hai): 
// -> "0", "false", " ", [], {}, function(){}

let stringZero = "0"; // String ke andar 0 hai (Truthy)
if (stringZero) {
    console.log("6. Truthy Check: Yeh if chal gaya kyun ke '0' string ke andar hai.");
}

// 3. Khali Array [] aur Khali Object {} ko check karne ka Pro tareeqa
// Kyun ke khali array aur khali object dono Truthy hote hain, hum inhein aisay check karte hain:

let emptyArray = [];
if (emptyArray.length === 0) {
    console.log("7. Array Check: Array bilkul khali hai (length 0 hai).");
}

let emptyObject = {};
if (Object.keys(emptyObject).length === 0) {
    console.log("8. Object Check: Object bilkul khali hai (keys ki length 0 hai).");
}

// === Bonus: Nullish Coalescing Operator (??) ===
// Yeh operator sirf aur sirf 'null' aur 'undefined' par focus karta hai.
// Agar pehli value null/undefined ho to dusri le lo, warna pehli hi chalao.
let serverResponse = null;
let fallbackValue = serverResponse ?? "System Error: Default Value";
console.log("9. Nullish Operator:", fallbackValue);