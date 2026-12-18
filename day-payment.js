const customerName = "Ali";
const amount = -5;
const status = "success";


if (amount <= 0) {
    console.log("Invalid amount");
} else {

   
    let fee;

    if (amount >= 500) {
        fee = 20;
    } else {
        fee = 10;
    }

   
    const total = amount + fee;

    
    console.log(`Customer: ${customerName}, Status: ${status}, Total: ${total.toFixed(2)}`);
}