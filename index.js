const display = document.getElementById("display");

let firstnumber=0;
let remember; 
let nextNumber;
let operator; 

function number7 () {
    if(nextNumber) { 
        display.value ="7"; 
        nextNumber=false;  
    } else { 
    if(display.value==="0") {  
        display.value ="7"; 
    } else { 
        display.value +="7";  
    }
    }
}
function number8 () {
    if(nextNumber) {
        display.value ="8";
        nextNumber=false;
    } else {
    if(display.value==="0") {
        display.value ="8";
    } else {
        display.value +="8";
    } 
    } 
}
function number9 () {
    if(nextNumber) {
        display.value ="9";
        nextNumber=false;
    } else {
    if(display.value==="0") {
        display.value ="9";
    } else {
        display.value +="9";
    }
    }
}
function number4 () {
    if(nextNumber) {
        display.value ="4";
        nextNumber=false;
    } else {
    if(display.value==="0") {
        display.value ="4";
    } else {
        display.value +="4";
    }
    }
}
function number5 () {
    if(nextNumber) {
        display.value ="5";
        nextNumber=false;
    } else {
    if(display.value==="0") {
        display.value ="5";
    } else {
        display.value +="5";
    }
    }
}
function number6 () {
    if(nextNumber) {
        display.value ="6";
        nextNumber=false;
    } else {
    if(display.value==="0") {
        display.value ="6";
    } else {
        display.value +="6";
    }
    }
}
function number1 () {
    if(nextNumber) {
        display.value ="1";
        nextNumber=false;
    } else {
    if(display.value==="0") {
        display.value ="1";
    } else {
        display.value +="1";
    }
    }
}
function number2 () {
    if(nextNumber) {
        display.value ="2";
        nextNumber=false;
    } else {
    if(display.value==="0") {
        display.value ="2";
    } else {
        display.value +="2";
    }
    }
}
function number3 () {
    if(nextNumber) {
        display.value ="3";
        nextNumber=false;
    } else {
    if(display.value==="0") {
        display.value ="3";
    } else {
        display.value +="3";
    }
    }
}
function number0 () {
    if(nextNumber) {
        display.value ="0";
        nextNumber=false;
    } else {
    if(display.value==="0") {
        display.value ="0";
    } else {
        display.value +="0";
    }
    }
}
function number00 () {
    if(nextNumber) {
        display.value ="00";
        nextNumber=false;
    } else {
    if(display.value==="0") {
        display.value ="0";
    } else {
        display.value +="00";
    }
    }
}
function reset() {
    console.log(firstnumber=0);
    display.value =`0`;
    remember =undefined;
    nextNumber =false;
}
function decimalPoint() {
    if ( display.value.includes(".") )return;
    if(nextNumber) {
        display.value="0.";
        nextNumber=false;
    } else {
        display.value +=".";
    }
}

function operatorPlus() { 
    if (nextNumber) return;
    if(remember===undefined) {
        remember=Number(display.value);
    } else {
        remember=Number(remember)+ Number(display.value);
    }
    display.value =remember;
    operator = "+";
    nextNumber =true;

}
function operatorMinus() { 
    if (nextNumber) return;
    if(remember===undefined) {
        remember=Number(display.value);
    } else {
        remember=Number(remember)- Number(display.value);
    }
    display.value =remember;
    operator = "-";
    nextNumber =true;

}
function operatorAsterisk() { 
    if (nextNumber) return;
    if(remember===undefined) {
        remember=Number(display.value);
    } else {
        remember=Number(remember)* Number(display.value);
    }
    display.value =remember;
    operator = "*";
    nextNumber =true;

}
function operatorSlash() { 
    if (nextNumber) return;
    if(remember===undefined) {
        remember=Number(display.value);
    } else {
        remember=Number(remember)/ Number(display.value);
    }
    display.value =remember;
    operator = "/";
    nextNumber =true;

}

function equal() {
    if (remember === undefined) { 
        nextNumber = true;
        return;
    }
    const latestResult= Number(display.value);

    if (operator === "+") {
        remember += latestResult;
    } else if (operator === "-") {
        remember -= latestResult;
    } else if (operator === "*") {
        remember *= latestResult;
    } else if (operator === "/") {
        remember /= latestResult;
    }

    display.value = remember;
    remember = undefined;
    operator = undefined;
    nextNumber = true;
}
