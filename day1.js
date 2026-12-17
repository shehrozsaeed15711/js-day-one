let transactionId = "TXN1001"
 transactionId = "TXN1002"
 console.log(transactionId);

 const fullname = "shehroz"
console.log("customer " + fullname + "  paid successfully" )
console.log(`Customer ${fullname} paid successfully`);

const fee = 0.02
const rate = 500
const charges = 1.43
const total = fee + rate + charges

console.log (fullname + " have paid total " + total.toFixed(2) + " $")
console.log("Here is the breakdown " + "fee = " + fee + " rate = " + rate + " charges = " + charges  )
console.log(rate * fee);



const isRefunded = true;

if (isRefunded) {
  console.log("Payment was refunded");
}

const amount = 500;
console.log(amount === 500);


const status = "test";

if (status === "success") {
  console.log("Payment completed");
} else if (status === "pending") {
  console.log("Payment is still processing");
} else {
  console.log("Payment failed");
}

const amount = 501
fee = 20

if (amount >= 500){
  console.log("Fee is 20")
}
else{
  console.log("fee is 10")
}

const amount = 400;
let fee;

if (amount >= 500) {
  fee = 20;
} else {
  fee = 10;
}

console.log(fee);


let amount = 9

if (amount > 0) {
  console.log("amount is valid")
}
else{
  console.log("amount is invalid")
}