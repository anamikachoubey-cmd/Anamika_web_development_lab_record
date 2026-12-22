function calculate(op) {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let res;

    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("result").innerText = "Please enter both numbers";
        return;
    }

    if (op === '+') {
        res = n1 + n2;
    } else if (op === '-') {
        res = n1 - n2;
    } else if (op === '*') {
        res = n1 * n2;
    } else if (op === '/') {
        if (n2 === 0) {
            document.getElementById("result").innerText = "Cannot divide by zero";
            return;
        }
        res = n1 / n2;
    }

    document.getElementById("result").innerText = "Result: " + res;
}