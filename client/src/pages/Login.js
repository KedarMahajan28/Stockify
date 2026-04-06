import LoginCard from "../components/LoginCard";
import "./Login.css";

function Login() {
    return (
        <div className="landing-root">
            {/* Animated background blobs */}
            <div className="bg-blob blob-1" />
            <div className="bg-blob blob-2" />
            <div className="bg-blob blob-3" />

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <div className="hero-badge">
                        <span className="badge-dot" />
                        AI-Powered Portfolio Intelligence
                    </div>
                    <h1 className="hero-title">
                        Track. Analyze.<br />
                        <span className="hero-title-gradient">Invest Smarter.</span>
                    </h1>
                    <p className="hero-subtitle">
                        Stockify gives you real-time market data, AI-driven insights,
                        and portfolio analytics — all in one sleek dashboard.
                    </p>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-number">10K+</span>
                            <span className="stat-label">Stocks Tracked</span>
                        </div>
                        <div className="stat-divider" />
                        <div className="stat-item">
                            <span className="stat-number">AI</span>
                            <span className="stat-label">Advisor Built-in</span>
                        </div>
                        <div className="stat-divider" />
                        <div className="stat-item">
                            <span className="stat-number">Live</span>
                            <span className="stat-label">Market Data</span>
                        </div>
                    </div>
                </div>

                <div className="hero-card-wrapper">
                    <LoginCard />
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <p className="features-eyebrow">Everything you need</p>
                <h2 className="features-title">Built for serious investors</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon-wrap feature-icon-blue">
                            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                        </div>
                        <h3 className="feature-name">Live Portfolio Tracking</h3>
                        <p className="feature-desc">Monitor your current holdings with real-time price updates, P&L, and performance charts powered by live market feeds.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-wrap feature-icon-violet">
                            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        </div>
                        <h3 className="feature-name">AI Financial Advisor</h3>
                        <p className="feature-desc">Chat with our Groq-powered AI agent for personalized investment advice, market analysis, and portfolio recommendations.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-wrap feature-icon-emerald">
                            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                            </svg>
                        </div>
                        <h3 className="feature-name">Watchlist & Alerts</h3>
                        <p className="feature-desc">Build a curated watchlist of stocks you're interested in and track them alongside your actual portfolio in one place.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-wrap feature-icon-amber">
                            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <h3 className="feature-name">Analytics Dashboard</h3>
                        <p className="feature-desc">Get a bird's-eye view of your entire portfolio with interactive charts, sector allocation, and a daily AI market briefing.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Login;