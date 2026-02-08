const router = require("express").Router();

const controller = require("../controllers/accountControllers");
const mw = require("../middlewares/accountMiddleware");


// create account route with middleware
router.post(
    "/create",
    mw.validateCreateAccount,
    controller.createAccount
);


// check balance route with middleware
router.post(
    "/balance",
    mw.validateBalanceCheck,
    controller.checkBalance
);


module.exports = router;
