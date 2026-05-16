// === JavaScript Switch Statement ===

// Switch statement bilkul 'if-else' ki tarah decision making ke liye use hoti hai, 
// lekin yeh tab zyada behtar aur clean lagti hai jab ek hi variable ki bohot saari exact values check karni hon.

// 1. Basic Switch Statement (Din check karne ki example)
let day = 3;

switch (day) {
    case 1:
        console.log("1. Basic: Monday");
        break; // 'break' ka matlab hai "Mera kaam ho gaya, ab aagay check mat karo, bahar nikal jao".
    case 2:
        console.log("1. Basic: Tuesday");
        break;
    case 3:
        console.log("1. Basic: Wednesday"); // Variable day = 3 hai, toh yeh match ho jayega.
        break;
    case 4:
        console.log("1. Basic: Thursday");
        break;
    default:
        // Agar upar me se koi bhi case match na kare, toh 'default' chalta hai (jaise 'else' chalta hai).
        console.log("1. Basic: Invalid Day");
        break;
}

// 2. Fall-through Concept (Agar 'break' bhool jayen toh kya hoga?)
// Interview Question: Agar break nahi lagayenge, toh match hone wale case ke baad niche wale sare cases chalte jayenge jab tak koi break na mil jaye. Isko "Fall-through" kehte hain.
let month = "Feb";

switch (month) {
    case "Jan":
        console.log("2. Fall-through: January");
        break;
    case "Feb":
        console.log("2. Fall-through: February Match ho gaya!"); 
        // Yahan jan-bujh kar 'break' nahi lagaya!
    case "Mar":
        console.log("2. Fall-through: March bhi chal gaya (Break na hone ki wajah se)");
        break; // Yahan aakar code rukega
    default:
        console.log("2. Fall-through: Koi aur month");
}

// 3. Strict Checking (===)
// Switch statement under-the-hood hamesha strict equality (===) use karti hai. Yaani Data Type bhi same honi chahiye.
let score = "100"; // Yeh String hai

switch (score) {
    case 100: // Yeh Number check kar raha hai (Match NAHI hoga)
        console.log("3. Strict Check: Score is number 100");
        break;
    case "100": // Yeh String check kar raha hai (Match HO JAYEGA)
        console.log("3. Strict Check: Score is string 100"); 
        break;
    default:
        console.log("3. Strict Check: Score match nahi hua");
}