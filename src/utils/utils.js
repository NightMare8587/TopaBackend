function genAccountNumber() {
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

// generate 4-digit pin
function genPin() {
    return Math.floor(1000 + Math.random() * 9000).toString();
}

module.exports = {
    genAccountNumber,
    genPin
};