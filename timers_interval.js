// === JavaScript Timers: setTimeout aur setInterval ===

// ==========================================
// 1. setTimeout (Sirf EK dafa chalta hai delay ke baad)
// ==========================================
// Time hamesha milliseconds mein diya jata hai (1000 ms = 1 second)

console.log("1. Code shuru hua...");

const timeoutId = setTimeout(function() {
    console.log("2. Yeh message 3 second baad print hoga! (setTimeout)");
}, 3000); 

// STOPPING setTimeout:
// Agar aap chahte hain ke 3 second poore hone se pehle hi aap isko cancel kar dein:
// clearTimeout(timeoutId); // Yeh function ko chalne se rok dega.


// ==========================================
// 2. setInterval (Baar baar chalta hai waqfe ke baad)
// ==========================================

console.log("3. Interval start ho gaya...");
let count = 0;

// setInterval ko kisi variable (jaise intervalId) mein save karna zaroori hai 
// taake baad mein usko roka ja sake.
const intervalId = setInterval(function() {
    count++;
    console.log(`4. Yeh message har 2 second baad aayega. Count: ${count}`);
    
    // STOPPING setInterval:
    // Agar isko nahi rokenge toh yeh hamesha chalta rahega (Memory leak ka issue ban sakta hai)
    if (count === 5) {
        clearInterval(intervalId); // 5 dafa chalne ke baad interval ko rok dega
        console.log("5. Interval rok diya gaya hai! (clearInterval)");
    }
}, 2000);