// immediately  invoked  function expression
(function chai() // ya named iife  ha ku ka is fucntion ka name ha 
{
    console.log("DB Connect");
})();// global variables ka pollutions sa  bachny ka lia hum ya function use karty ha    
 // for next invoke function ka lia semicolon ka use karty ha 

((name)=>{// ya unnamed iffe ha 
    console.log(`DB Connect ${name}`);
}
)("unnamed")
