import React, { useState, useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router-dom";
import API from "../utils/API";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
    const { user } = useAuth0();
    const [briefing, setBriefing] = useState("");
    const [loadingInfo, setLoadingInfo] = useState("Checking your portfolio…");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        async function fetchBriefing() {
            if (!user) return;
            try {
                const res = await API.getStock({ user: user.sub, status: "current" });
                const currentStocks = res.data;

                if (!currentStocks || currentStocks.length === 0) {
                    if (isMounted) {
                        setBriefing("You have no current stocks. Add some from the Current Stocks page to generate a daily briefing.");
                        setIsLoading(false);
                    }
                    return;
                }

                if (isMounted) setLoadingInfo("Generating AI summary for your portfolio…");
                const tickers = currentStocks.map(s => s.symbol);
                const briefingRes = await axios.post("/api/ai/briefing", { tickers });

                if (isMounted) {
                    setBriefing(briefingRes.data.response);
                    setIsLoading(false);
                }
            } catch (err) {
                console.error("Error fetching briefing:", err);
                if (isMounted) {
                    setBriefing("Failed to load daily briefing. Please try again later.");
                    setIsLoading(false);
                }
            }
        }

        fetchBriefing();
        return () => { isMounted = false; };
    }, [user]);

    const greeting = () => {
        const h = new Date().getHours();
        if (h < 12) return "Good morning";
        if (h < 17) return "Good afternoon";
        return "Good evening";
    };

    return (
        <div className="db-root">
            {/* ── Header row ── */}
            <div className="db-header">
                <div className="db-header-left">
                    <p className="db-greeting">{greeting()},</p>
                    <h1 className="db-name">{user?.nickname || "Investor"} 👋</h1>
                    <p className="db-sub">Here's your portfolio overview for today.</p>
                </div>
                <div className="db-avatar-wrap">
                    {user?.picture
                        ? <img src={user.picture} alt={user.name} className="db-avatar" />
                        : <div className="db-avatar-placeholder">{user?.nickname?.[0]?.toUpperCase()}</div>
                    }
                    <div className="db-avatar-ring" />
                </div>
            </div>

            {/* ── Quick navigation cards ── */}
            <div className="db-nav-grid">
                <Link to="/current" className="db-nav-card db-nav-card--blue">
                    <div className="db-nav-icon">
                        <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                    </div>
                    <div className="db-nav-text">
                        <span className="db-nav-title">Current Stocks</span>
                        <span className="db-nav-desc">View & manage holdings</span>
                    </div>
                    <svg className="db-nav-arrow" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                </Link>

                <Link to="/interested" className="db-nav-card db-nav-card--violet">
                    <div className="db-nav-icon">
                        <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                    </div>
                    <div className="db-nav-text">
                        <span className="db-nav-title">Watchlist</span>
                        <span className="db-nav-desc">Stocks you're tracking</span>
                    </div>
                    <svg className="db-nav-arrow" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                </Link>

                <Link to="/advisor" className="db-nav-card db-nav-card--emerald">
                    <div className="db-nav-icon">
                        <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                    </div>
                    <div className="db-nav-text">
                        <span className="db-nav-title">AI Advisor</span>
                        <span className="db-nav-desc">Chat with your AI analyst</span>
                    </div>
                    <svg className="db-nav-arrow" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>

            {/* ── AI Briefing card ── */}
            <div className="db-briefing-card">
                {/* Card header */}
                <div className="db-briefing-header">
                    <div className="db-briefing-icon-wrap">
                        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="db-briefing-title">AI Morning Briefing</h2>
                        <p className="db-briefing-meta">Powered by Groq · {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</p>
                    </div>
                    <div className="db-briefing-live">
                        <span className="db-live-dot" />
                        Live
                    </div>
                </div>

                <div className="db-briefing-divider" />

                {/* Card body */}
                {isLoading ? (
                    <div className="db-briefing-loading">
                        <div className="db-spinner">
                            <div className="db-spinner-ring" />
                            <div className="db-spinner-ring db-spinner-ring--2" />
                        </div>
                        <p className="db-loading-text">{loadingInfo}</p>
                    </div>
                ) : (
                    <div className="db-briefing-body">
                        {briefing}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;