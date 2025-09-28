let display = document.querySelector("#display");
let button = document.querySelectorAll("button");

function appendTodisplay(input){
    display.value += input;
}

function Calculate(){
    try{
        display.value = eval(display.value);
    }
    catch{
        display.value = "Error";
        disable();
    }
  
}
function disable(){
    button.forEach(btn => {
        if(btn.innerText !== "AC"){
            btn.disabled = true;
        }
    });
}
 function Enabled(){
    button.forEach(btn => {
        btn.disabled = false;
    });
 }
function AllClear(input){
    display.value = "";
    Enabled();
}
function Clear(input){
    display.value = display.value.toString().slice(0,-1);
}


