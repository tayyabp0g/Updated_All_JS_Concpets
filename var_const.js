var name = "tayyab"
console.log(name)
const roll = "BSCS51F22070"
console.log(roll)

// 🔴 VAR DEMO
function varDemo() {
  console.log("VAR DEMO");

  if (true) {
    var x = 10;
  }

  console.log("x:", x); // ✅ accessible (function scope)

  var x = 20; // ✅ re-declare allowed
  console.log("x after redeclare:", x);
}

varDemo();


// 🟢 LET DEMO
function letDemo() {
  console.log("\nLET DEMO");

  if (true) {
    let y = 30;
    console.log("y inside block:", y); // ✅ works
  }

  //console.log(y);   ❌ Error (uncomment karke dekho)

  let y = 40;
  y = 50; // ✅ update allowed
  console.log("y after update:", y);
}

letDemo();


// 🔵 CONST DEMO
function constDemo() {
  console.log("\nCONST DEMO");

  const z = 100;
  console.log("z:", z);

 //  z = 200;  ❌ Error (reassign nahi kar sakte)

  const obj = { name: "Ali" };
  obj.name = "Ahmed"; // ✅ object change ho sakta hai
  console.log("object:", obj);
}

constDemo();


console.table([name, roll]) 