// Sab se pehle form ko select karte hain
const form = document.querySelector('form');

// Form ke 'submit' event par ek function chalayenge.
// 'submit' event button click karne ya 'Enter' dabane par chalta hai.
form.addEventListener('submit', function(e) {
    // Yeh line form ko submit hone se rokti hai, taake page refresh na ho.
    e.preventDefault();

    // Height aur Weight ki values ko input fields se nikalte hain.
    // parseInt() string ko number me convert karta hai.
    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const results = document.querySelector('#results');

    // Yahan hum check kar rahe hain ke user ne sahi value di hai ya nahi.
    if (isNaN(height) || height <= 0) {
        results.innerHTML = `Please height sahi se enter karein.`;
    } else if (isNaN(weight) || weight <= 0) {
        results.innerHTML = `Please weight sahi se enter karein.`;
    } else {
        // BMI Calculate karne ka formula: weight (kg) / (height(m) * height(m))
        // Hum height ko cm se meter me convert karne ke liye 100 se divide karte hain.
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);

        // Result ko page par dikhate hain
        let message = `Aapka BMI hai: ${bmi}. `;

        if (bmi < 18.6) message += "Aap Underweight hain.";
        else if (bmi >= 18.6 && bmi <= 24.9) message += "Aap Normal Range mein hain.";
        else message += "Aap Overweight hain.";
        
        results.innerHTML = message;
    }
});