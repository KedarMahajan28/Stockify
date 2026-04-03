const router = require("express").Router();
const axios = require("axios");

const AI_SERVICE_URL = "http://localhost:8000/api";

// @route   POST /api/ai/chat
// @desc    Send a message to the AI Advisor
// @access  Public (should be private in prod)
router.post("/chat", async (req, res) => {
    try {
        const { message, portfolio } = req.body;
        const response = await axios.post(`${AI_SERVICE_URL}/chat`, {
            message,
            portfolio
        });
        res.json(response.data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "AI Service Error" });
    }
});

// @route   POST /api/ai/rag
// @desc    Ask a RAG query about a ticker's SEC filings
// @access  Public
router.post("/rag", async (req, res) => {
    try {
        const { query, ticker } = req.body;
        const response = await axios.post(`${AI_SERVICE_URL}/rag/query`, {
            query,
            ticker
        });
        res.json(response.data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "AI Service Error" });
    }
});

// @route   POST /api/ai/briefing
// @desc    Generate a morning briefing for an array of tickers
// @access  Public
router.post("/briefing", async (req, res) => {
    try {
        const { tickers } = req.body;
        const response = await axios.post(`${AI_SERVICE_URL}/briefing`, {
            tickers
        });
        res.json(response.data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "AI Service Error" });
    }
});
// @route   GET /api/ai/historical/:ticker
// @desc    Get historical stock data
// @access  Public
router.get("/historical/:ticker", async (req, res) => {
    try {
        const { ticker } = req.params;
        const response = await axios.get(`${AI_SERVICE_URL}/historical/${ticker}`);
        res.json(response.data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "AI Service Error" });
    }
});

module.exports = router;
