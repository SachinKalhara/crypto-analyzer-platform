import { Activity, Mail, Shield, Globe } from 'lucide-react';
import './Footer.css'; 

export default function Footer() {
  return (
    <footer className="footer-premium">
      <div className="footer-glow-line"></div>
      
      <div className="footer-main-grid">
        {/* Brand Section */}
        <div className="footer-brand-section">
          <h2 className="footer-logo">
            <Activity className="icon-neon" size={24} /> Crypto Analyzer
          </h2>
          <p className="footer-description">
            Advanced algorithmic trading signals, high-frequency market data, and automated technical analysis for modern investors.
          </p>
          <div className="social-icons">
        
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links-group">
          <h3>Ecosystem</h3>
          <ul>
            <li><a href="#">Trading View</a></li>
            <li><a href="#">Market Screeners</a></li>
            <li><a href="#">Algorithmic Bots</a></li>
            <li><a href="#">Portfolio Simulation</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="footer-links-group">
          <h3>Resources</h3>
          <ul>
            <li><a href="#">API Documentation</a></li>
            <li><a href="#">Indicator Guide (EMA/RSI)</a></li>
            <li><a href="#">System Architecture</a></li>
            <li><a href="#">Open Source</a></li>
          </ul>
        </div>

        {/* Contact & Status */}
        <div className="footer-contact-section">
          <h3>Network Status</h3>
          <div className="status-indicator">
            <span className="pulse-ring"></span>
            <span className="status-text-green">All Systems Operational</span>
          </div>
          <div className="server-ping">
            <Globe size={14} /> Binance WSS: <span>12ms</span>
          </div>
          <a href="sachinkalharalearns@gmail.com.com" className="support-email">
            <Mail size={14} /> sachinkalharalearns@gmail.com
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom-bar">
        <div className="disclaimer-premium">
          <Shield size={16} className="shield-icon" />
          <p>
            <strong>High-Risk Investment Warning:</strong> Cryptocurrency trading involves significant risk and may result in the loss of your capital. 
            The technical indicators and algorithms provided herein do not constitute financial advice.
          </p>
        </div>
        <div className="copyright-area">
          <p>&copy; {new Date().getFullYear()} Crypto Analyzer. All rights reserved.</p>
          <div className="legal-links">
            <a href="#">Privacy</a>
            <span className="separator">|</span>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}