// Sab se pehle hum clock wale div ko select karte hain
const clockElement = document.querySelector('#clock');

// setInterval(function, milliseconds) - Yeh function har makhsoos waqt ke baad code ko repeat karta hai
// 1000 milliseconds = 1 second
setInterval(function() {
    let date = new Date(); // Yeh har second naya current date/time utha kar layega
    
    // toLocaleTimeString() automatically time ko local format (jaise 10:25:30 AM) mein convert kar deta hai
    clockElement.innerHTML = date.toLocaleTimeString(); 
}, 1000);