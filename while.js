// === 4. While Loop ===
// 'while' loop tab use karte hain jab humein pehle se exact na pata ho ke kitni dafa loop chalana hai, 
// balki humein tab tak chalana ho jab tak koi condition true rahay.
console.log("\n--- While Loop Concept ---");
let j = 1; // Initialization loop se bahar hoti hai
while(j <= 3) { // Condition shuru mein check hoti hai
    console.log("While Loop chal raha hai, j ki value: " + j);
    j++; // Increment/Decrement loop ke andar hota hai
}

// === 5. Do-While Loop ===
// 'do-while' loop ki khaas baat yeh hai ke yeh kam az kam EK DAFA zaroor chalta hai, 
// chahe shuru mein hi condition false kyun na ho! Kyun ke isme condition aakhir mein check hoti hai.
console.log("\n--- Do-While Loop Concept ---");
let k = 10;
do {
    // Yeh block pehli dafa laazmi chalega bina condition check kiye
    console.log("Do-While Loop chal gaya! k ki value: " + k);
    k++;
} while(k <= 5); // Yahan condition false hai (11 <= 5), isliye loop doosri dafa nahi chalega lekin pehli dafa chal chuka hoga.