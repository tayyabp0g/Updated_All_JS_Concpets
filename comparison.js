console.log( 3 > 1)
 console.log("3" > 1)
 // ===  that is the strict check with types 
 console.log("4" === 4)


 //data types 

 // primitive call by value 
  // sring , number , boolean , null , undifiend , symbol , bigInt 
 let name = "Tayyab"
let roll = 70
let male = true
let money = null
let viza = undefined

const id = Symbol(1)
const another_Id = Symbol(1)

console.log(id === another_Id)

// Non primitive non reference 
   // array , objects ,  functions

 const fruit = ["apple" , "banana" ,"orange"]
 console.log(fruit)

 const myobj ={
    name: "Tayyab",
    age:22
 }

 console.log(myobj)

 function mess() {
  console.log("Hello this is the function ")
}

console.log(mess())

//stack use hoti ha primiive ma 

// let a = 10
// let b = a

// b = 20

// console.log(a) // 10 ✅
// console.log(b)

//heap non primitive ma use hoti ha

let a = { val: 10 }
let b = a

b.val = 20

console.log(a.val) // 20 ❌ (change ho gaya)
    