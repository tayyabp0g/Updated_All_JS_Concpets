let obj = {
    name: "Tayyab",
    roll_no: 10,
    greet: function show()
    {
        console.log(this.name)
    }

}
obj.greet()


const chai = () => {
    let username = "ali"
    console.log(username)
    
}
chai()

//arrow function kia hota ha let var = () => {}  ya impilict ha is ma return lagana hota ha
    const add = (a , b) => {
        return a + b


    }

  //  const add = (a , b) => (a + b) ya exlict ha is  ma return ka keyword ki ni lihkna hota 
    console.log(add(2,3))   

