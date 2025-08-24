import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());


mongoose.connect("mongodb://127.0.0.1:27017/AI")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));


const messageSchema = new mongoose.Schema(
  {
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now } 
  },
  { versionKey: false }
);

const Message = mongoose.model("Message", messageSchema);


app.post("/message", async (req, res) => {
  try {
    const { message } = req.body;
    const newMessage = new Message({ message });
    await newMessage.save();


    res.status(201).json({ message: newMessage.message });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});


app.get("/messages", async (req, res) => {
  try {
    const messages = await Message.find({}, { _id: 0, message: 1 }); // only message
    res.json(messages);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
