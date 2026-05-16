// === 1. document.querySelector() ka Concept ===
// Yeh HTML document mein se sirf PEHLA matching element select karta hai.

console.log("--- querySelector ---");
// ID ke zariye select karna (CSS ki tarah '#' lagate hain)
const mainTitle = document.querySelector('#main-heading');
// Agar aapke HTML mein <h1 id="main-heading">...</h1> hoga, toh yeh usko pakar lega.

// Class ke zariye select karna (CSS ki tarah '.' lagate hain)
const firstButton = document.querySelector('.btn-primary');
// Agar page par 5 buttons hain jinki class 'btn-primary' hai, toh querySelector sirf sab se oopar wale PEHLE button ko layega.


// === 2. document.querySelectorAll() ka Concept ===
// Yeh page par mojood SARAY matching elements ko select karta hai aur ek NodeList (Array jaisi list) return karta hai.

console.log("\n--- querySelectorAll ---");
const allParagraphs = document.querySelectorAll('.text-para');
// Agar 10 paragraphs hain jinki class 'text-para' hai, toh yeh un sab ko pakar lega.

// Ab kyun ke yeh ek list hai, hum is par 'forEach' loop laga sakte hain jo humne pehle seekha tha!
// Yeh loop har paragraph par baari baari jayega aur hum uska text ya style change kar sakte hain.
allParagraphs.forEach((para, index) => {
    console.log(`Paragraph number ${index + 1} select ho gaya!`);
    
    // Example ke tor par, is line se har us paragraph ka rang neela (blue) ho jayega:
    // para.style.color = "blue"; 
});

// === 3. Naye Elements Create aur HTML me Add (Append) karna ===
// Hum JavaScript ke zariye khud naye HTML tags bana kar page me daal sakte hain.

console.log("\n--- Create and Append Elements ---");

// Step 1: Naya element create karna (document.createElement)
const newHeading = document.createElement('h2');

// Step 2: Usme text, class, ya attributes add karna
newHeading.innerText = "Yeh Heading JavaScript se banayi gayi hai!";
newHeading.className = "dynamic-heading";
newHeading.style.color = "purple";
newHeading.style.padding = "10px";

// Step 3: Is naye element ko kisi Parent element ke andar (as a child) lagana
// Pehle us parent tag ko select karenge (jaise 'querySelector' se)
const mainContainer = document.querySelector('.container'); 

// Agar '.container' HTML mein mojood hai toh uske andar daal do, warna direct body me laga do
if (mainContainer) {
    mainContainer.appendChild(newHeading); // appendChild naye element ko parent ke bilkul end me laga deta hai
    console.log("Nayi heading container mein add ho gayi!");
} else {
    document.body.appendChild(newHeading); // direct body tag ke andar laga dega
    console.log("Container nahi mila, isliye heading direct body mein add ho gayi!");
}

// === 4. Elements ko Edit / Change karna ===
// Pehle se mojood elements ka text, HTML, style ya attributes change karna.

console.log("\n--- Edit and Change Elements ---");

// Maan lijiye humne upar jo 'newHeading' banayi usko edit karna hai
newHeading.innerText = "Text Change Ho Gaya Hai!"; // Sirf text change karta hai
newHeading.innerHTML = "<u>HTML Tag ke sath text change!</u>"; // HTML tags ko bhi render karta hai

// Classes aur styles ko modify karna
newHeading.classList.add("highlight"); // Nayi class add karna
newHeading.classList.remove("dynamic-heading"); // Purani class hatana
newHeading.style.backgroundColor = "lightblue"; // Direct style update karna

// Attributes (jaise id, title, src) change karna
newHeading.setAttribute("title", "Hover karne par yeh tooltip nazar aayega"); 
console.log("Heading ki properties successfully update/edit ho chuki hain!");


// === 5. Elements ko Remove (Delete) karna ===
// Kisi bhi element ko DOM (HTML page) se mukammal tor par hatana.

console.log("\n--- Remove Elements ---");

// Tarika 1: Direct Remove (Modern aur asaan tarika)
// newHeading.remove(); // Agar is line se comment (//) hata dein, toh newHeading page se foran delete ho jayegi!
console.log("Agar aap element.remove() chalayenge toh wo page se delete ho jayega.");

// Tarika 2: Parent ke zariye Child ko Remove karna
// document.body.removeChild(newHeading); 
// Yeh tarika tab use hota hai jab aapko parent tag ke zariye kisi specific child ko delete karna ho.