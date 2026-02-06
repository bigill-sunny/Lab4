function makeSquarer() {
  function square(n) {
    return n * n;
  }
  return square;
}

const squareIt = makeSquarer();

function showSquare() {
  const inputValue = Number(document.getElementById("numberInput").value);
  const result = squareIt(inputValue);
  document.getElementById("output").textContent =
    `Square of ${inputValue} is ${result}`;
}
