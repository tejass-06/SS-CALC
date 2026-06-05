let display = document.getElementById("display");

function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;
        
        if (expression === "") {
            return;
        }
        
        expression = expression.replace(/÷/g, "/").replace(/×/g, "*").replace(/−/g, "-");
        
        let result = eval(expression);
        
        result = Math.round(result * 1000) / 1000;
        
        console.log(display.value + " = " + result);
        
        display.value = result;
        
    } catch (error) {
        display.value = "Error";
    }
}

document.addEventListener("keydown", function(event) {
    const key = event.key;
    
    if (key >= "0" && key <= "9") {
        appendValue(key);
    }
    else if (key === "+" || key === "-" || key === "*" || key === "/" || key === ".") {
        appendValue(key);
    }
    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }
    else if (key === "Backspace") {
        event.preventDefault();
        deleteLast();
    }
    else if (key === "Escape") {
        clearDisplay();
    }
});