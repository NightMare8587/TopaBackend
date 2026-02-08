const { accounts } = require("../db/db");
const { genAccountNumber, genPin } = require("../utils/utils");


// CREATE ACCOUNT
exports.createAccount = (req, res) => {

    const { phoneNumber } = req.body;

    const accountNumber = genAccountNumber();
    const pin = genPin();

    const account = {
        phoneNumber,
        accountNumber,
        pin,
        balance: 1000,
        createdAt: Date.now()
    };

    accounts.set(accountNumber, account);

    console.log("📦 account stored in memory");

    res.json({
        message: "Account created",
        accountNumber,
        pin,
        balance: account.balance
    });
};


// CHECK BALANCE
exports.checkBalance = (req, res) => {

    const { accountNumber, pin } = req.body;

    const account = accounts.get(accountNumber);

    if (!account) {
        return res.status(404).json({
            error: "Account not found"
        });
    }

    if (account.pin !== pin) {
        return res.status(401).json({
            error: "Invalid pin"
        });
    }

    res.json({
        accountNumber,
        balance: account.balance
    });
};
