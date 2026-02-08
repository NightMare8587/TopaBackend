// middleware 1 — validate create account request
exports.validateCreateAccount = (req, res, next) => {
    const { phoneNumber } = req.body;

    if (!phoneNumber) {
        return res.status(400).json({
            error: "phoneNumber is required"
        });
    }

    if (phoneNumber.length !== 10) {
        return res.status(400).json({
            error: "phoneNumber must be 10 digits"
        });
    }

    console.log("✅ create account middleware passed");

    next(); // move to controller
};


// middleware 2 — validate balance request
exports.validateBalanceCheck = (req, res, next) => {
    const { accountNumber, pin } = req.body;

    if (!accountNumber || !pin) {
        return res.status(400).json({
            error: "accountNumber and pin required"
        });
    }

    console.log("✅ balance middleware passed");

    next();
};
