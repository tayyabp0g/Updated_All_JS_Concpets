
   
        // 1. document.getElementById ka use karke elements ko select karna
        const titleElement = document.getElementById("main-title");
        const paraElement = document.getElementById("my-paragraph");
        const buttonElement = document.getElementById("change-btn");

        // 2. Button par Click Event lagana taake click hone par kuch action ho
        buttonElement.addEventListener("click", function() {
            // 3. Elements ka content aur style modify karna
            titleElement.innerText = "DOM Manipulation Seekhein!"; // Text change kiya
            titleElement.style.color = "blue"; // Color change kiya
            
            paraElement.innerHTML = "Aapne button click kiya aur DOM update ho gaya!"; // HTML ke sath text change kiya
            paraElement.className = "highlight"; // CSS class add ki jis se background yellow ho jayega
        });
    