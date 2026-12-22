let button = document.getElementById("greet");
let message = document.getElementById("message");
let clicks = 0;

button.addEventListener("click", function () {
    clicks = clicks + 100;
    message.textContent = "boom " + clicks + "times";
});