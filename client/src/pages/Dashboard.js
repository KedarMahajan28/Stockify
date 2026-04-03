import React, { useState, useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import Profile from "../components/Profile";
import API from "../utils/API";
import axios from "axios";

function Dashboard() {
    const { user } = useAuth0();
    const [briefing, setBriefing] = useState("");
    const [loadingInfo, setLoadingInfo] = useState("Checking your portfolio...");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        
        async function fetchBriefing() {
            if (!user) return;
            try {
                // 1. Get current user's stocks
                const res = await API.getStock({ user: user.sub, status: "current" });
                const currentStocks = res.data;
                
                if (!currentStocks || currentStocks.length === 0) {
                    if (isMounted) {
                        setBriefing("You have no current stocks. Add some from the Current Stocks page to generate a daily briefing.");
                        setIsLoading(false);
                    }
                    return;
                }
                
                if (isMounted) setLoadingInfo("Generating AI summary for your portfolio...");
                const tickers = currentStocks.map(stock => stock.symbol);
                
                // 2. Fetch the AI briefing
                const briefingRes = await axios.post("/api/ai/briefing", { tickers });
                
                if (isMounted) {
                    setBriefing(briefingRes.data.response);
                    setIsLoading(false);
                }
                
            } catch (error) {
                console.error("Error fetching briefing:", error);
                if (isMounted) {
                    setBriefing("Failed to load daily briefing. Please try again later.");
                    setIsLoading(false);
                }
            }
        }
        
        fetchBriefing();
        
        return () => { isMounted = false; };
    }, [user]);

    return (
        <div className="container dashboard-container">
            <div className="row top-margin">
                <div className="col s12 m4">
                    <Profile />
                </div>
                <div className="col s12 m8">
                    <div className="card glass-card premium-shadow animate-fade-in">
                        <div className="card-content">
                            <h4 className="card-title gradient-text glow-text">AI Morning Briefing</h4>
                            <div className="divider" style={{margin: '20px 0'}}></div>
                            {isLoading ? (
                                <div className="center-align" style={{padding: '30px 0'}}>
                                    <div className="preloader-wrapper small active">
                                        <div className="spinner-layer spinner-blue-only">
                                            <div className="circle-clipper left"><div className="circle"></div></div>
                                            <div className="gap-patch"><div className="circle"></div></div>
                                            <div className="circle-clipper right"><div className="circle"></div></div>
                                        </div>
                                    </div>
                                    <p className="loading-text">{loadingInfo}</p>
                                </div>
                            ) : (
                                <div className="briefing-content markdown-body" style={{whiteSpace: "pre-wrap", lineHeight: '1.6'}}>
                                    {briefing}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard;