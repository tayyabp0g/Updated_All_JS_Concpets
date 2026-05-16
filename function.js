// function ka kam ha package bana lo or jab wo set of statements chiya ho is ko  ues kar lo 
function greet(){
    console.log("functions");
    
}

greet()

function add(a , b)
{
    return a + b
}

console.log(add(2,3))

function loginUser(username)
{
    if (!username)
    {
        console.log("please enter a username")
        return
    }
    return `${username} just logged in`
}

//console.log(loginUser())
console.log(loginUser("Tayyab"))


function calculate( ...num)
{
    return num
}
console.log(calculate(2,3,4,5))
