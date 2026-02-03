// Step 1: Create a CONST variable (declared but NOT assigned yet)
const a=1;
function myFunction() {
  a = 10;
  console.log(a);
}
myFunction();
a = 1;
console.log(a);