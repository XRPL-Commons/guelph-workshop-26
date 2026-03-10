import chalk from "chalk";
import { Client, Payment, xrpToDrops } from "xrpl";

export async function payment() {
    const client = new Client("wss://s.altnet.rippletest.net:51233/");
    
    await client.connect();

    const { wallet: sender, balance: senderBalance } = await client.fundWallet();
    const { wallet: receiver, balance: receiverBalance } = await client.fundWallet();
    
    console.log("Sender: ", sender.address);
    console.log("Sender balance: ", senderBalance);

    console.log("Receiver: ", receiver.address);
    console.log("Receiver balance: ", receiverBalance);

    const paymentTx: Payment = {
        Account: sender.address,
        TransactionType: "Payment",
        Destination: receiver.address,
        Amount: xrpToDrops(1)
    }

    const paymentResult = await client.submitAndWait(paymentTx, { wallet: sender, autofill: true });

    if(paymentResult.result.validated) {
        console.log("✅ Payment successful: ", paymentResult.result.hash);
    } else {
        console.log("❌ Payment failed: ", paymentResult.result);
    }

    client.disconnect();
}
