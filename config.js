const mongoose = require('mongoose');

const connect = mongoose.connect('mongodb://127.0.0.1:27017/BookNest');

connect.then(() => {
    console.log("Connected successfully to database - 2");
})
.catch((err) => {
    console.log("Database cannot be connected", err);
});

const RegisterSchema = new mongoose.Schema({
    fname: { type: String },
    lname: { type: String },
    clgName: { type: String },
    clgCode: { type: String },
    email: { type: String },
    phno: { type: String },
    password: { type: String }
});

const collection = new mongoose.model("users", RegisterSchema);

module.exports = collection;
