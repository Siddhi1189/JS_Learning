let click = document.querySelector(".click button")
let items = ["Login", "New emails", "Meeting in 10 min", "New msg"];
let text = document.querySelector(".click .text");
let i = 0
let interval 
click.addEventListener("click", ()=> {
    interval = setInterval(()=> {
        text.innerHTML = items[i];
        i++;
        if(i == items.length) {
            clearInterval(interval);
        }
    }, 1000);
})