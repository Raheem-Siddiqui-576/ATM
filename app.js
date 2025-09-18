let amount = +(prompt("Enter your value"));
let output = document.getElementById("output");
let entered = document.getElementById("entered-value");

if (isNaN(amount) || amount <= 0) {
    output.innerHTML = "<div class='error'>Enter a correct value</div>";
}
else if (amount % 10 !== 0) {
    output.innerHTML = "<div class='error'>Yeh ATM sirf 10 ke multiple accept karta hai.</div>";
}
else {
    entered.innerHTML = `<div class="entered">Your value: <strong>${amount}</strong></div>`;
    
    let n1000 = 0, n500 = 0, n100 = 0, n50 = 0, n20 = 0, n10 = 0;

    while (amount >= 1000) { n1000++; amount -= 1000; }
    while (amount >= 500) { n500++; amount -= 500; }
    while (amount >= 100) { n100++; amount -= 100; }
    while (amount >= 50) { n50++; amount -= 50; }
    while (amount >= 20) { n20++; amount -= 20; }
    while (amount >= 10) { n10++; amount -= 10; }

    output.innerHTML = `
      <table>
        <tr><th>Note</th><th>Quantity</th></tr>
        <tr><td>1000</td><td>${n1000}</td></tr>
        <tr><td>500</td><td>${n500}</td></tr>
        <tr><td>100</td><td>${n100}</td></tr>
        <tr><td>50</td><td>${n50}</td></tr>
        <tr><td>20</td><td>${n20}</td></tr>
        <tr><td>10</td><td>${n10}</td></tr>
      </table>
    `;
}