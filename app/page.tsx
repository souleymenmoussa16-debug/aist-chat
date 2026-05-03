"use client";

import { useState } from "react";

export default function Page() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Salut 👋 je suis AIST, pose-moi une question !" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;

    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage })
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: data.reply || "Erreur IA 😢" }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Erreur serveur 😢" }
      ]);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🤖 AIST</h1>

      <div style={{ border: "1px solid #ccc", height: 400, overflowY: "auto", padding: 10 }}>
        {messages.map((m, i) => (
          <p key={i}>
            <b>{m.role === "user" ? "Toi" : "AIST"}:</b> {m.text}
          </p>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Pose ta question..."
        style={{ width: "80%" }}
      />

      <button onClick={sendMessage}>Envoyer</button>
    </div>
  );
}