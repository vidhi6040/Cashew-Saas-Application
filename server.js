const express = require("express");
require("dotenv").config();

const app = express();
app.use(express.json());

const pool = require("./src/config/db")


app.get("/", (req, res) => {
    res.send("Testing Cashew Saas Solution and Tested Database Connection");
});

pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.error(err);
    } else {
        console.log('DB Connected:', res.rows[0]);
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});