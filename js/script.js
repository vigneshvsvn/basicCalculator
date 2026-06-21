function getValues() {
  let num1Input = document.getElementById("num1").value;
  let num2Input = document.getElementById("num2").value;

  if (num1Input === "" || num2Input === "") {
    document.getElementById("result").innerText = "Please enter both numbers";
    return null;
  }

  let num1 = Number(num1Input);
  let num2 = Number(num2Input);

  return [num1, num2];
}

function add() {
  let values = getValues();
  if (values === null) return;

  let [num1, num2] = values;

  document.getElementById("result").innerText = num1 + num2;
}

function subtract() {
  let values = getValues();
  if (values === null) return;

  let [num1, num2] = values;

  document.getElementById("result").innerText = num1 - num2;
}

function multiply() {
  let values = getValues();
  if (values === null) return;

  let [num1, num2] = values;

  document.getElementById("result").innerText = num1 * num2;
}

function divide() {
  let values = getValues();
  if (values === null) return;

  let [num1, num2] = values;

  if (num2 === 0) {
    document.getElementById("result").innerText = "Cannot divide by zero";
  } else {
    document.getElementById("result").innerText = num1 / num2;
  }
}

function squareRoot() {
  let num1Input = document.getElementById("num1").value;

  if (num1Input === "") {
    document.getElementById("result").innerText = "Please enter the first number";
    return;
  }

  let num1 = Number(num1Input);

  document.getElementById("result").innerText = Math.sqrt(num1);
}

function cubeRoot() {
  let num1Input = document.getElementById("num1").value;

  if (num1Input === "") {
    document.getElementById("result").innerText = "Please enter the first number";
    return;
  }

  let num1 = Number(num1Input);

  document.getElementById("result").innerText = Math.cbrt(num1);
}

function power() {
  let values = getValues();
  if (values === null) return;

  let [num1, num2] = values;

  document.getElementById("result").innerText = Math.pow(num1, num2);
}
