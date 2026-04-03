import React, { useState } from "react";
import axios from "axios";
//import "./AiAdvisor.css"; // Basic styles for our chat

const AiAdvisor = () => {
    const [messages, setMessages] = useState([
        { role: "system", content: "Hello! I am your AI Financial Advisor. Ask me about stocks, news, or query SEC filings (RAG)." }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // Toggle for normal Chat vs RAG 10-K search
    const [isRagMode, setIsRagMode] = useState(false);
    const [ragTicker, setRagTicker] = useState("AAPL");

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newMessages = [...messages, { role: "user", content: input }];
        setMessages(newMessages);
        setInput("");
        setIsLoading(true);

        try {
            if (isRagMode) {
                const { data } = await axios.post("/api/ai/rag", {
                    query: input,
                    ticker: ragTicker
                });
                setMessages([...newMessages, { role: "system", content: `(RAG ${ragTicker}) ${data.response}` }]);
            } else {
                // In a real app, send actual portfolio data from context or state
                const { data } = await axios.post("/api/ai/chat", {
                    message: input,
                    portfolio: [{ ticker: "AAPL", shares: 10 }]
                });
                setMessages([...newMessages, { role: "system", content: data.response }]);
            }
        } catch (err) {
            setMessages([...newMessages, { role: "system", content: "Error connecting to AI service." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container" style={{ marginTop: "30px", marginBottom: "30px" }}>
            <div className="row animate-fade-in">
                <div className="col s12">
                    <h3 className="center-align gradient-text glow-text">AI Financial Advisor</h3>
                    <div className="switch center-align" style={{ marginBottom: "20px" }}>
                        <label style={{color: '#94a3b8', fontWeight: 500}}>
                            ReAct Agent
                            <input type="checkbox" checked={isRagMode} onChange={(e) => setIsRagMode(e.target.checked)} />
                            <span className="lever"></span>
                            10-K RAG Mode
                        </label>
                    </div>
                    {isRagMode && (
                        <div className="input-field center-align">
                            <input
                                type="text"
                                value={ragTicker}
                                onChange={(e) => setRagTicker(e.target.value.toUpperCase())}
                                placeholder="Ticker for RAG (e.g. AAPL)"
                                style={{ width: "200px", textAlign: "center" }}
                            />
                        </div>
                    )}

                    <div className="chat-box glass-card premium-shadow" style={{ height: "400px", overflowY: "scroll", padding: "20px", display: "flex", flexDirection: "column", marginBottom: '20px' }}>
                        {messages.map((msg, index) => (
                            <div key={index} style={{
                                alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                                background: msg.role === "user" ? "linear-gradient(135deg, #3b82f6, #2563eb)" : "rgba(30, 41, 59, 0.8)",
                                border: msg.role === "system" ? "1px solid rgba(255,255,255,0.1)" : "none",
                                color: "#f8fafc",
                                padding: "12px 18px",
                                borderRadius: msg.role === "user" ? "20px 20px 4px 20px" : "20px 20px 20px 4px",
                                marginBottom: "12px",
                                maxWidth: "75%",
                                whiteSpace: "pre-wrap",
                                boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                            }}>
                                {msg.content}
                            </div>
                        ))}
                        {isLoading && <div style={{ alignSelf: "flex-start", color: '#94a3b8', padding: '10px' }} className="loading-text">
                            <em>Thinking... (ensure FastAPI is running)</em>
                        </div>}
                    </div>

                    <form onSubmit={handleSend} style={{ display: "flex", gap: "10px", alignItems: 'center' }}>
                        <input
                            type="text"
                            className="validate"
                            placeholder="Type your message..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            style={{ flexGrow: 1, margin: 0 }}
                        />
                        <button className="btn waves-effect waves-light blue" type="submit" disabled={isLoading} style={{height: '45px', display: 'flex', alignItems: 'center'}}>
                            Send <i className="material-icons right" style={{marginLeft: '8px'}}>send</i>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AiAdvisor;
