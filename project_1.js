const buttons = document.querySelectorAll('button') // 'btn' ki jagah 'button' tag ka naam aayega
const body = document.querySelector('body')
buttons.forEach((button) => {
    button.addEventListener('click', (e) => {
        if(e.target.id === 'btn_1')
        {
            body.style.backgroundColor = 'yellow' // HTML ke mutabiq colors theek kar diye gaye hain
        }
        else if(e.target.id == 'btn_2')
         {
            body.style.backgroundColor = 'green' 
        }
        else if(e.target.id == 'btn_3')
        {
            body.style.backgroundColor = 'pink'
        }
        else if(e.target.id == 'btn_4')
        {
            body.style.backgroundColor = 'orange'   
        }
        else if(e.target.id == 'btn_5')
        {
            body.style.backgroundColor = 'purple'
        }
    })
})