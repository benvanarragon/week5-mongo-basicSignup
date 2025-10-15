const mongoose = require("mongoose");
const express  = require("express");
const Signup = require("./models/Signup");
const app = express();

require("dotenv").config();


app.use(express.json()); // parse JSON bodies
app.use(express.static("public")); // serves the public folder to the server


mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("Connection error: ", err));

//ROUTES GO HERE

//CREATE -> POST CODE GOES HERE
// CREATE​

app.post('/signups', async (req, res) => {
    try {
    const s = await Signup.create(req.body);
        res.status(201).json(s);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on ${PORT}`));