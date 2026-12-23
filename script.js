let button = document.getElementById("greet");
let message = document.getElementById("message");
let clicks = 0;

button.addEventListener("click", function () {
    clicks = clicks + 1;
    if (clicks == 1) {
        message.textContent = "1 click";
    } else if (clicks == 3){
            message.textContent = "3 clicks! Dare devil.";
    } else if (clicks == 5) {
        message.textContent = "5 clicks! Avengers doomsday.";
    } else {
        message.textContent = "You clicked " + clicks + "times";
    }
});

let themeButton = document.getElementById("theme");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});