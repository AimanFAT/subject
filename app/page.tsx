// app/page.tsx
"use client";

import { useState } from "react";

export default function Page() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateDocument() {
    if (!prompt.trim()) return;
    setLoading(true);

    // یہاں اصل AI API call ہوگی (آپ چاہیں تو OpenAI API integrate کرسکتے ہیں)
    // فی الحال ہم fake response دے رہے ہیں
    await new Promise((r) => setTimeout(r, 1000));

    setResult(`📄 Legal Document Generated:
    
This is a simple AI-generated legal draft based on your input: "${prompt}". 
You can now copy and modify it as needed.`);
    setLoading(false);
  }

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h1 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: 10 }}>
        AI Legal Document Generator
      </h1>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter details (e.g., contract type, parties, terms)..."
        style={{
          width: "100%",
          height: 120,
          padding: 10,
          border: "1px solid #ccc",
          borderRadius: 8,
          marginBottom: 10,
          resize: "vertical",
        }}
      />

      <button
        onClick={generateDocument}
        disabled={loading}
        style={{
          background: loading ? "#aaa" : "#0070f3",
          color: "#fff",
          padding: "10px 20px",
          border: "none",
          borderRadius: 8,
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: "bold",
        }}
      >
        {loading ? "Generating..." : "Generate Document"}
      </button>

      {result && (
        <div
          style={{
            background: "#f4f4f4",
            marginTop: 20,
            padding: 15,
            borderRadius: 8,
            whiteSpace: "pre-wrap",
          }}
        >
          {result}
        </div>
      )}
    </main>
  );
}
