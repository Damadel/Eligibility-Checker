let Age = 23;
let hasID = true;
let hasPaid = false;

if (Age < 18) {
  console.log("Too young");
} else if (!hasID) {
  console.log("ID required");
} else if (!hasPaid) {
  console.log("Payment required");
} else {
  console.log("Access granted");
}
