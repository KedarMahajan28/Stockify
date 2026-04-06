import "./index.css";
import AuthenticationBtn from "../AuthenticationBtn";

function LoginCard() {
    return (
        <div className="lc-card">
            {/* Top accent bar */}
            <div className="lc-accent-bar" />

            {/* Glow ring behind card */}
            <div className="lc-glow-ring" />

            <div className="lc-inner">
                {/* Logo mark */}
                <div className="lc-logo-mark">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <rect width="32" height="32" rx="10" fill="url(#lc-grad)" />
                        <path d="M8 22l5-7 4 5 3-4 4 6" stroke="white" strokeWidth="2.2"
                              strokeLinecap="round" strokeLinejoin="round" />
                        <defs>
                            <linearGradient id="lc-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#3b82f6" />
                                <stop offset="1" stopColor="#7c3aed" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <span className="lc-logo-text">Stockify</span>
                </div>

                <h2 className="lc-title">Welcome back</h2>
                <p className="lc-subtitle">
                    Sign in to access your personalized portfolio, real-time market data, and AI advisor.
                </p>

                {/* Divider */}
                <div className="lc-divider">
                    <span />
                    <p>Continue with</p>
                    <span />
                </div>

                <div className="lc-btn-wrap">
                    <AuthenticationBtn />
                </div>

                <p className="lc-terms">
                    By continuing, you agree to our{" "}
                    <a href="#terms" className="lc-link">Terms of Service</a>{" "}
                    and{" "}
                    <a href="#privacy" className="lc-link">Privacy Policy</a>.
                </p>

                {/* Trust badges */}
                <div className="lc-badges">
                    <div className="lc-badge">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        Secure Auth
                    </div>
                    <div className="lc-badge">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        Privacy First
                    </div>
                    <div className="lc-badge">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        Live Data
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginCard;