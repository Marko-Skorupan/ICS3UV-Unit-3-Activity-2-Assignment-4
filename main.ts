/**
 * @author Marko Skorupan
 * @version 1.0.0
 * @date 2025-11-20
 * @fileoverview " Validate interest calculations and formatting for a 10-year table without loops "
 */

//INPUT
//Input requested values
let initial = Number(prompt("Enter inital value: "));
let rate = Number(prompt("Enter intrest rate (e.g., 0.07)"));

let current = initial

//PROCESS
function show(year: number) {
  let interest = current * rate;
  let newValue = current + interest;

  console.log(
    year.toString().padEnd(5) +
    "$" + initial.toFixed(2).padEnd(12) +
    "$" + interest.toFixed(2).padEnd(14) +
    "$" + newValue.toFixed(2)
  );
  current = newValue
}

//OUTPUT
console.log("Year  Initial Value  Intrest Gained  Current Value");
show(1);
show(2);
show(3);
show(4);
show(5);
show(6);
show(7);
show(8);
show(9);
show(10);
