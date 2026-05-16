//  let a = 10 
//  var b = 20
//  const c = 30 
//  console.log(a,b,c) 
//  if(true){
//     let a = 40
//     var b = 50
//     const c = 60
//     //local scope jo ka sarif is curly braces ka andar tak ha lakin var ka variable problem karta ha
//  }
//  console.log(a,b,c)

 function one(){
    const  first= 10
    function two()
    {
     console.log(first)
     second = 20
    }
//  console.log(second)
    two()
 }
 one()
