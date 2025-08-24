import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import axios from "axios";

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, message: "Hello", type: "User" },
    { id: 2, message: "Hi! How can I help you?", type: "Bot" },
  ]);
  const [message, setMessage] = useState("");


  const genAI = new GoogleGenerativeAI("API_KEY");

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!message) return;

    try {
    
      await axios.post("http://localhost:5000/message", { message });


      const newUserMessage = { id: messages.length + 1, message, type: "User" };
      setMessages((prev) => [...prev, newUserMessage]);
      setMessage("");

      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(message);
      const botText = result.response.text();


      const newBotMessage = { id: messages.length + 2, message: botText, type: "Bot" };
      setMessages((prev) => [...prev, newBotMessage]);

    } catch (error) {
      console.error(error);
    }
  };

  const clearMessage = () => setMessages([]);

  return (
    <div className="flex flex-col justify-between h-screen p-4 bg-gradient-to-br from-[#4FAAFF] via-purple-500 to-[#DC5D83]">
      <main className="mb-auto rounded-lg p-4 bg-white m-4">
        <h1 className="text-4xl text-black font-black">Chat with Gemini</h1>
      </main>

      {/* Message Area */}
      <div className="flex flex-col gap-2 w-full p-4 overflow-y-auto">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={msg.type === "User" ? "flex w-full flex-row-reverse" : "flex w-full"}
          >
            <div className={`flex w-fit rounded-lg p-4 ${msg.type === "User" ? "bg-white" : "bg-gray-400 text-white"}`}>
              {msg.message}
            </div>
          </div>
        ))}
      </div>

 
      <div className="flex flex-row gap-2 w-full h-24 p-4">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage(e)}
          className="w-full p-4 rounded-lg placeholder:font-bold cursor-text"
          placeholder="Let's Talk...."
        />
        <button onClick={sendMessage} className="bg-blue-400 text-white p-4 rounded-xl">
          Send
        </button>
        <button onClick={clearMessage} className="bg-blue-400 text-white p-4 rounded-xl">
          Clear
        </button>
      </div>
    </div>
  );
}
