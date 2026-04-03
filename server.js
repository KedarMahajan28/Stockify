require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const routes = require("./routes");
const cron = require("node-cron");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3001;

// Define middleware here
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve up static assets (production)
if (process.env.NODE_ENV === "production") {
    app.use(express.static("client/dist"));
}

// Add routes, both API and view
app.use(routes);

// Connect to MongoDB (Atlas in all environments via MONGODB_URI in .env)
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error("❌  MONGODB_URI is not set. Please create a .env file with your MongoDB Atlas connection string.");
    process.exit(1);
}

mongoose
    .connect(MONGODB_URI)
    .then(() => {
        console.log("✅  MongoDB Atlas connected successfully");
        
        // Schedule Morning Briefing at 8:00 AM every day
        cron.schedule("0 8 * * *", async () => {
             console.log("Running Daily Morning Briefing Cron Job...");
             try {
                // In a real app, we'd fetch actual user portfolios from MongoDB here.
                // For demonstration, we'll use a hardcoded list of major tickers.
                const tickers = ["AAPL", "MSFT", "GOOG"];
                const response = await axios.post("http://localhost:3001/api/ai/briefing", { tickers });
                console.log("Morning Briefing Generated:", response.data.response);
                // Then, save this to a Notification/Briefing DB collection, or email it.
             } catch(err) {
                 console.error("Cron Job Error:", err.message);
             }
        });

        // Start the API server only after DB is connected
        app.listen(PORT, () => {
            console.log(`🌎  ==> API Server now listening on PORT ${PORT}!`);
        });
    })
    .catch((err) => {
        console.error("❌  MongoDB connection error:", err.message);
        process.exit(1);
    });