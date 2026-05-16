// === JAVASCRIPT PROMISES, ASYNC/AWAIT, AUR TRY/CATCH ===

// Promise bilkul aam zindagi ke waday ki tarah hai. Ya toh wada poora hoga (resolve), ya toot jayega (reject).

// ========================================================
// CONCEPT 1: Promise banana aur .then() / .catch() use karna
// ========================================================

const promiseOne = new Promise(function(resolve, reject) {
    // Yeh ek Asynchronous task hai (jaise network se data lana ya timer lagana)
    setTimeout(function() {
        let isError = false; // Isko 'true' kar ke check karein toh catch chalega
        
        if (!isError) {
            resolve({ username: "Tayyab", id: 101 }); // Wada poora ho gaya, data bhej do
        } else {
            reject("ERROR: Pehla wada toot gaya, data nahi mila!"); // Wada toot gaya, error bhej do
        }
    }, 2000); // 2 second ka delay
});

// Promise ko consume karna (istemaal karna)
promiseOne
    .then(function(user) {
        // .then() us waqt chalta hai jab promise 'resolve' hota hai
        console.log("1. Promise Then/Catch Se Resolve Hua:", user);
    })
    .catch(function(error) {
        // .catch() us waqt chalta hai jab promise 'reject' hota hai
        console.log("1. Promise Reject Hua:", error);
    });


// ========================================================
// CONCEPT 2: Async/Await aur Try/Catch ka istemal
// ========================================================
// Aaj kal modern JavaScript mein .then/.catch ki jagah async/await zyada use hota hai kyun ke code parhna asaan hota hai.

const promiseTwo = new Promise(function(resolve, reject) {
    setTimeout(function() {
        let isError = false; // Isko 'true' kar ke dekhein toh catch block chalega
        if (!isError) {
            resolve({ course: "JavaScript Mastery", price: "Free" });
        } else {
            reject("ERROR: Dusra wada toot gaya!");
        }
    }, 3500); // 3.5 second ka delay
});

async function consumePromiseTwo() {
    try {
        // await ka matlab hai "Jab tak promise poora na ho, yahin ruko"
        const response = await promiseTwo;
        console.log("2. Async/Await Se Data Aaya:", response);
    } catch (error) {
        // Agar promise reject hua toh try fail ho jayega aur code seedha catch block mein aayega
        console.log("2. Async/Await Mein Error Aaya:", error);
    }
}

// Function ko call karna
consumePromiseTwo();