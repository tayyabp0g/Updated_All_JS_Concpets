//obj ki destrcuting
const course = {    
    coursename: "js " ,
    prince : 445
}

const {coursename} = course
console.log(coursename)
console.log(course)

// yar api ka data objects ma ata ah objects ma array b hoti ha  to is sa  parshan ni hona ha 
    

// =======================================================
// === API Ko Call Karna, Object Mein Badalna Aur Data Nikalna ===
// =======================================================

// Ek function banate hain jo API se data layega. (async lagana zaroori hai kyun ke internet se data aane mein waqt lagta hai)
async function getUserData() {
    try {
        // 1. API ko call karna (fetch use kar ke)
        // Hum yahan GitHub ki public API use kar rahe hain ek sample data ke liye
        const response = await fetch('https://api.github.com/users/defunkt');

        // 2. Data ko JavaScript Object (JSON) mein badalna
        const data = await response.json(); // .json() text ko real JS Object mein convert karta hai
        
        // 3. Object se data nikalna (Destructuring jo aapne upar seekhi thi)
        // Humein us bare se pure object me se sirf name, followers, aur location nikalni hai
        const { name, followers, location } = data;

        console.log(`\n--- Nikala Gaya Data ---`);
        console.log(`User ka Naam: ${name}`);
        console.log(`Followers: ${followers}`);
        console.log(`Location: ${location}`);
        
    } catch (error) {
        console.log("Data laane mein masla aa gaya:", error);
    }
}

// Function ko call karte hain
getUserData();