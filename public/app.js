const out = document.getElementById("output");

document.getElementById("run").addEventListener("click", () => {
  out.innerHTML = "";
  for (let i = 1; i <= 100; i++) {
    const word = i % 15 === 0 ? "FizzBuzz" : i % 5 === 0 ? "Buzz" : i % 3 === 0 ? "Fizz" : String(i);
    const li = document.createElement("li");
    li.textContent = word;
    li.className = word.toLowerCase().replace(/\d+/, "");
    out.append(li);
  }
});
