const express = require('express');
const validator = require('./middleware/validator.middleware');


const app = express();
app.use(express.json());

app.post("/register", validator.validateRegistration, (req, res) => {
    const { username,email, password } = req.body;
 });


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

module.exports = app;