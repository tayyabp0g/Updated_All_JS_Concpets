// String is used the single and double quotes 
 let str1 = "Heloo"
 let str2 = "Tayyab"
 let con = str1 + str2
 console.log(con)
 let age = 22
 let sen = `Tayyab is ${age} years old`
 console.log(sen)


 // yar ya object string ha is ma built in functions ha 
 const gameName = new String("Tayyab")
 console.log(gameName)
 console.log(gameName[0])
 console.log(gameName.__proto__)//object ay ga 
 console.log(gameName.length)//size
 console.log(gameName.toUpperCase())
 console.log(gameName.charAt(2))
 console.log(gameName.indexOf("b"))
 console.log(gameName.split("")) //individual kar ka da ga sab characters ko
 console.log(gameName.trim())//blank sapces ko khatam karti ha
 console.log(gameName.substring(0,2))// tor ka short lati ha
 console.log(gameName.slice(0,2))// specific peace of string
 console.log(gameName.replace('a','e'))
 
 
 // === Mazeed Commonly Used String Methods ===
 const sampleStr = "  Hello Tayyab, welcome to JS!  ";
 
 console.log(gameName.toLowerCase()) // Sab characters chote (lowercase) kar dega
 console.log(gameName.includes("Tay")) // Check karega ke "Tay" string mein hai ya nahi (true ya false dega)
 console.log(gameName.startsWith("Ta")) // Check karega ke string "Ta" se shuru ho rahi hai ya nahi
 console.log(gameName.endsWith("ab")) // Check karega ke string "ab" par khatam ho rahi hai ya nahi
 
 console.log(sampleStr.trimStart()) // Sirf shuru ki khali spaces khatam karega
 console.log(sampleStr.trimEnd()) // Sirf aakhir ki khali spaces khatam karega
 
 console.log(gameName.concat(" is a developer")) // Do strings ko aapas mein jorne ke liye
 console.log(gameName.padStart(10, "*")) // Shuru mein characters lagayega taake total length 10 ho jaye
 console.log(gameName.padEnd(10, "-")) // Aakhir mein characters lagayega taake total length 10 ho jaye
 console.log(gameName.repeat(3)) // String ko 3 dafa repeat karega
 
 console.log(sampleStr.replaceAll("e", "X")) // String mein jahan jahan 'e' hai sab ko 'X' se replace karega
 console.log(gameName.charCodeAt(0)) // Index 0 wale character (T) ka ASCII/Unicode code number dega
 console.log(sampleStr.search("welcome")) // Word dhoond kar uska index number batayega