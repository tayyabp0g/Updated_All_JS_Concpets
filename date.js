// Date object humein system ki current date aur time nikalne mein madad karta hai
let mydate = new Date()

// 1. Normal Date Output: (Yeh thora complex raw format hota hai jaise: 2026-05-07T04:26:02.123Z)
console.log(mydate) 

// 2. toString(): Pori date aur time ko asaan padhne laiq text (string) mein badal deta hai timezone ke sath (jaise: Thu May 07 2026 04:26:02 GMT+0000).
console.log(mydate.toString())

// 3. toDateString(): Sirf Date ka hissa nikalta hai, Time aur timezone hata deta hai (jaise: Thu May 07 2026).
console.log(mydate.toDateString())

// 4. toLocaleString(): Humare local standard ke hisab se date aur time dono ko khoobsurat format karta hai (jaise: 5/7/2026, 4:26:02 AM).
console.log(mydate.toLocaleString())

// 5. toLocaleDateString(): Sirf local date nikal kar deta hai short format mein (jaise: 5/7/2026).
console.log(mydate.toLocaleDateString())

// 6. toLocaleTimeString(): Sirf local time nikal kar deta hai (jaise: 4:26:02 AM).
console.log(mydate.toLocaleTimeString())

// === Timestamp ko Sahi Format (Readable Date) mein laana ===

let timestamp = Date.now() // Yeh 1 Jan 1970 se ab tak ke milliseconds deta hai
console.log("Raw Timestamp (ms):", timestamp) 

// 1. Timestamp ko wapas readable date banane ke liye usko new Date() mein paas karein:
let convertedDate = new Date(timestamp)
console.log("Sahi Format Date:", convertedDate.toLocaleString())

// 2. Milliseconds ko Seconds mein convert karna (Professional level pe aksar use hota hai):
console.log("Seconds mein timestamp:", Math.floor(Date.now() / 1000))
