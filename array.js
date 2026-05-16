// === Basic Array Methods ===
let arr  = [1,2,3,4,5]
console.log(arr)
console.log(arr.length) // Array ki length (total size) batata hai

arr.push(6) // push(): Array ke aakhir (end) mein naya element add karta hai
console.log("After push:", arr)

arr.pop() // pop(): Array ke aakhir se ek element nikal (delete) deta hai
console.log("After pop:", arr)

arr.unshift(0) // unshift(): Array ke shuru (start) mein naya element add karta hai
console.log("After unshift:", arr)

arr.shift() // shift(): Array ke shuru se ek element nikal (delete) deta hai
console.log("After shift:", arr)

// === Mazeed Important Array Methods ===

console.log(arr.includes(3)) // includes(): Check karta hai ke array mein value majood hai ya nahi (true/false dega)
console.log(arr.indexOf(3)) // indexOf(): Value ka index number batata hai (agar na mile to -1 dega)

const newArr = arr.join("-") // join(): Array ko string mein convert kar deta hai aur values ke darmiyan "-" laga dega
console.log("After join (String ban gaya):", newArr) 

// === Slice aur Splice (Interviews ke liye bohat important) ===

console.log("Original Array before slice:", arr)
const mySlice = arr.slice(1, 3) // slice(): Array ka ek hissa nikalta hai. Index 1 se le kar 2 tak dega (3 shamil nahi hota). Original array change nahi hota.
console.log("Slice result:", mySlice)
console.log("After slice original array:", arr) // Original wesa hi rahega

const mySplice = arr.splice(1, 3) // splice(): Array me se hissa PAKA nikal leta hai. Index 1 se shuru karega aur aagay ke 3 elements nikalega.
console.log("Splice result:", mySplice)
console.log("After splice original array:", arr) // Original array cut ho jayega (Data muttate ho jayega)

// === Arrays ko Jorna (Merging) ===
const marvel_heroes = ["Thor", "Ironman", "Spiderman"]
const dc_heroes = ["Superman", "Flash", "Batman"]

const all_heroes = marvel_heroes.concat(dc_heroes) // concat(): Do ya do se zyada arrays ko jor kar naya array banata hai
console.log("Concat result:", all_heroes)

const all_new_heroes = [...marvel_heroes, ...dc_heroes] // Spread Operator (...): Yeh modern aur sab se zyada use hone wala tareeqa hai arrays jorne ka
console.log("Spread Operator result:", all_new_heroes)

// === Nested Array ko Single Banana (Flattening) ===
const nested_array = [1, 2, [3, 4], 5, [6, 7, [8, 9]]]
const flat_array = nested_array.flat(Infinity) // flat(): Array ke andar mojud arrays ko khol kar ek single plain array bana deta hai
console.log("Flat result:", flat_array)

// === Array Check aur Convert karna ===
console.log(Array.isArray("Tayyab")) // isArray(): Check karega ke di gayi value properly array hai ya nahi (true/false)
console.log(Array.from("Tayyab")) // from(): Kisi bhi string (ya data) ko letters mein tod kar array mein convert kar dega (['T', 'a', 'y', 'y', 'a', 'b'])

let score1 = 100, score2 = 200, score3 = 300
console.log(Array.of(score1, score2, score3)) // of(): Alag alag variables ya values ko mila kar ek naya array bana deta hai