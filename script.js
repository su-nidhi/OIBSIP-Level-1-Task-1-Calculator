let string = "";
let buttons = document.querySelectorAll(".button");
Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            string = eval(string);
            document.querySelector('input').value = string;
        }
        else if (e.target.innerHTML == 'CLR') {
            string = " ";
            document.querySelector('input').value = string;
        }

        else if (e.target.innerHTML == 'DEL') {
            string = string.slice(0, -1);
            document.querySelector('input').value = string;
        }

        else {
            console.log(e.target);
            string = string + e.target.innerHTML;
            document.querySelector('input').value = string;
        }
    })
})

document.addEventListener('keydown', (e => {
    if (/[0-9+\-*/.]/.test(e.key)) {
        string += e.key;
        document.querySelector('input').value = string;
    }
    else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        string = eval(string);
        document.querySelector('input').value = string;
    } else if (e.key === "Backspace") {
        string = string.slice(0, -1);
        document.querySelector('input').value = string;
    }
}))