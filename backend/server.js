const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://db:27017/appdb")
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("DB ERROR:", err));

// Schema
const Message = mongoose.model("Message", {
    message: String
});

// Save message
app.post("/save", async (req, res) => {
    try {
        const msg = new Message({ message: req.body.message });
        await msg.save();
        res.json({ status: "Saved" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Save failed" });
    }
});

// Get messages
app.get("/data", async (req, res) => {
    try {
        const data = await Message.find();
        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Fetch failed" });
    }
});

// Start server
app.listen(80, () => {
    console.log("Backend running on port 80");
});
