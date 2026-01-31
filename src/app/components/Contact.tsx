"use client";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Sending...");
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    });

    if (res.ok) {
      setStatus("Message saved to database!");
      (e.target as HTMLFormElement).reset();
    } else {
      setStatus("Error saving message.");
    }
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-800/30 rounded-3xl p-8 md:p-12 border border-slate-100 dark:border-slate-800">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input 
            name="name" 
            placeholder="Your Name" 
            required 
            className="w-full p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-600 outline-none transition-all dark:text-white" 
          />
          <input 
            name="email" 
            type="email" 
            placeholder="Email Address" 
            required 
            className="w-full p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-600 outline-none transition-all dark:text-white" 
          />
        </div>
        <textarea 
          name="message" 
          placeholder="How can I help you?" 
          required 
          rows={5} 
          className="w-full p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-600 outline-none transition-all dark:text-white" 
        />
        <button 
          type="submit" 
          disabled={status === "Sending..."}
          className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold hover:bg-blue-700 hover:scale-[1.02] active:scale-95 transition-all disabled:bg-slate-400"
        >
          {status || "Send Message"}
        </button>
      </form>
    </div>
  );
}