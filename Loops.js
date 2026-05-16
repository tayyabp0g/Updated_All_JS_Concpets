// === 1. Basic For Loop ===
// 'i' (iterator) 1 se shuru hoga, 4 tak chalega, aur har dafa 1 se barega (i++)
console.log("--- Basic For Loop ---");
for(let i = 1; i <= 4; i++) {
    console.log("Hello, Count: " + i);
}

// === 2. Break Keyword ===
// 'break' ka matlab hai loop ko wahin tod do aur bilkul bahar nikal aao.
console.log("\n--- Break Concept ---");
for(let i = 1; i <= 10; i++) {
    if(i === 5) {
        console.log("5 aa gaya! Loop yahan break ho jayega.");
        break; // Jaise hi i=5 hoga, loop totally khatam ho jayega.
    }
    console.log("Value of i is: " + i);
}

// === 3. Continue Keyword ===
// 'continue' ka matlab hai sirf is dafa wali bari (iteration) skip kardo, aur loop ko agle chakar se jari rakho.
console.log("\n--- Continue Concept ---");
for(let i = 1; i <= 5; i++) {
    if(i === 3) {
        console.log("3 aa gaya! Isko skip karte hain aur aagay barhte hain.");
        continue; // i=3 ke liye iske neeche wala 'console.log' nahi chalega, loop sidha i=4 par chala jayega.
    }
    console.log("Value of i is: " + i);
}

