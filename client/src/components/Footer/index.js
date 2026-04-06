function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-footer-inner">
                <div className="footer-brand">
                    <svg width="22" height="22" viewBox="0 0 32 32" fill="none" style={{ flexShrink: 0 }}>
                        <rect width="32" height="32" rx="10" fill="url(#footer-grad)" />
                        <path d="M8 22l5-7 4 5 3-4 4 6" stroke="white" strokeWidth="2.2"
                              strokeLinecap="round" strokeLinejoin="round" />
                        <defs>
                            <linearGradient id="footer-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#3b82f6" />
                                <stop offset="1" stopColor="#7c3aed" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <span className="footer-brand-name">Stockify</span>
                </div>
                <p className="footer-copy">© {new Date().getFullYear()} Stockify. All rights reserved.</p>
                <div className="footer-links">
                    <a href="#privacy" className="footer-link">Privacy</a>
                    <a href="#terms" className="footer-link">Terms</a>
                    <a href="#contact" className="footer-link">Contact</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;