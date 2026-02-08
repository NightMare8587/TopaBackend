const express = require("express");

const app = express();

// middleware — parse JSON body
app.use(express.json());

// mount routes
app.use("/api/account", require("./routes/accountRoutes"));
// test route
app.get("/", (req, res) => {
    res.send("Welcome to TopaBank 🚀");
});
module.exports = app;
