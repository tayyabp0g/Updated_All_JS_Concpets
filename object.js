// const tinder_User = new Object() // that is the singleton 
const tinder_User = {}
console.log(tinder_User)
tinder_User.id = "123abc"
tinder_User.name = "tayyab" 
console.log(tinder_User)
const regular_User = {
    email: "t373265@gmail.com",
    fullName :{
        first_name: "Tayyab",
        last_name : "Muhammad"
    }

    }
    console.log(regular_User)
    console.log(regular_User.fullName.first_name)   

    const obj1 = {
        1 : 'a',
        2 : 'b'
    }

    const obj2 = {
        3 : 'a',
        4 : 'b'
    }

    const obj3 = Object.assign({}, obj1, obj2)
    const obj4 = {...obj1, ...obj2}
    console.log(obj4)   


    console.log(Object.keys(tinder_User));
    console.log(Object.values(tinder_User));
    console.log(Object.entries(tinder_User));
    console.log(Object.getOwnPropertyNames(tinder_User));
    console.log(Object.getOwnPropertyDescriptors(tinder_User));
    console.log(Object.create(tinder_User));
    console.log(Object.isExtensible(tinder_User));
    console.log(Object.isFrozen(tinder_User));
    console.log(Object.isSealed(tinder_User));
    console.log(Object.isPrototypeOf(tinder_User));
    console.log(Object.is(tinder_User));
    console.log(Object.isSealed(tinder_User));
    console.log(Object.isFrozen(tinder_User));
    console.log(Object.isExtensible(tinder_User));
    console.log(Object.is(tinder_User));
    console.log(Object.isPrototypeOf(tinder_User));
    console.log(Object.isSealed(tinder_User));
    console.log(Object.isFrozen(tinder_User));
    console.log(Object.isExtensible(tinder_User));
    console.log(Object.is(tinder_User));
    console.log(Object.isPrototypeOf(tinder_User)); 