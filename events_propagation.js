// === JavaScript Events, Bubbling, aur Capturing ===

// Farz karein aapke HTML mein kuch is tarah ka structure hai:
// <div id="grandparent">
//     <div id="parent">
//         <button id="child">Click Me!</button>
//     </div>
// </div>

const grandparent = document.querySelector('#grandparent');
const parent = document.querySelector('#parent');
const child = document.querySelector('#child');

// ==========================================
// 1. EVENT BUBBLING (Default Behavior - Neeche se Upar)
// Child -> Parent -> Grandparent
// ==========================================

child.addEventListener('click', function(e) {
    console.log("1. Child Button Clicked!");
});

parent.addEventListener('click', function(e) {
    console.log("2. Parent Div Clicked!");
});

grandparent.addEventListener('click', function(e) {
    console.log("3. Grandparent Div Clicked!");
});

// Agar aap "Child" par click karenge toh console mein output aayega:
// 1. Child Button Clicked!
// 2. Parent Div Clicked!
// 3. Grandparent Div Clicked!
// (Kyun ke event bubble ban kar upar tak gaya hai)


// ==========================================
// 2. STOP PROPAGATION (Bubbling ko rokna)
// ==========================================

child.addEventListener('click', function(e) {
    console.log("Child Button Clicked! Aur Event yahin ruk gaya.");
    e.stopPropagation(); // Yeh line event ko parent tak jaane se rok degi!
});


// ==========================================
// 3. EVENT CAPTURING (Upar se Neeche)
// Grandparent -> Parent -> Child
// ==========================================
// Capturing ko on karne ke liye humein 'addEventListener' mein 3rd argument 'true' dena parta hai.

// grandparent.addEventListener('click', function(e) {
//     console.log("Grandparent Clicked! (Capturing Phase)");
// }, true); // 'true' ka matlab hai ke yeh event capturing phase mein chalega, bubbling mein nahi.