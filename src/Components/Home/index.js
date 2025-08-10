import React from "react";
import "./index.css";
import { FaGoogle } from 'react-icons/fa';

export default function HomePage() {
    const handleLogin = () => {
        window.location.href = "http://localhost:5000/login";
    };

    return (
        <div className="main-container">
            <div className="company-home">
                {/* HERO SECTION */}
                <section className="hero">
                    <div className="hero-content">
                        <h1>Intelligent Email Assistant</h1>
                        <p>
                            Harness the power of AI to read, prioritize, and respond to your emails — faster, smarter, and with zero stress.
                        </p>
                        <button className="google-login-btn" onClick={handleLogin}>
                            <FaGoogle size={22} />
                            &nbsp; &nbsp; Login with Google
                        </button>
                        <p className="hero-note">Free trial • No credit card required</p>
                    </div>
                    <div className="hero-media">
                        <img
                            src="https://i.pinimg.com/736x/47/b7/ce/47b7cebbabeb46d9a9372fcf1979f3fc--dashboard-design-dashboard-ui.jpg"
                            alt="AI Email Dashboard"
                        />
                    </div>
                </section>

                {/* ABOUT SECTION */}
                <section className="about">
                    <div className="about-media">
                        <img
                            src="https://img.freepik.com/premium-photo/team-hands-collaboration-meeting-business-people-agreement-together-papers-work-office-group-employee-hand-teamwork-agree-pile-company-goal-strategy-plan_590464-85221.jpg?w=2000"
                            alt="Team collaborating"
                        />
                    </div>
                    <div className="about-text">
                        <h2>Redefining Email Productivity</h2>
                        <p>
                            Inboxes are overflowing. Deadlines are missed. Our AI assistant changes that. We intelligently categorize, summarize, and prioritize every message so you focus only on what matters most.
                        </p>
                    </div>
                </section>

                {/* HOW IT WORKS */}
                <section className="steps">
                    <h2>How It Works</h2>
                    <div className="step-list">
                        <div className="step-card">
                            <img
                                src="https://images.unsplash.com/photo-1603791440384-56cd371ee9a7"
                                alt="Secure sign-in"
                            />
                            <h4>Connect Your Email</h4>
                            <p>Secure OAuth sign-in, no passwords stored.</p>
                        </div>
                        <div className="step-card">
                            <img
                                src="https://tse4.mm.bing.net/th/id/OIP.T9FUMXN2u0hvDNZN0o8kGwHaEe"
                                alt="AI scanning emails"
                            />
                            <h4>AI Analyzes & Sorts</h4>
                            <p>Organized by priority and topic instantly.</p>
                        </div>
                        <div className="step-card">
                            <img
                                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
                                alt="User replying"
                            />
                            <h4>Take Action</h4>
                            <p>Summaries, smart replies, and follow-up reminders.</p>
                        </div>
                    </div>
                </section>

                {/* FEATURES */}
                <section className="features">
                    <h2>Built for Professionals</h2>
                    <div className="feature-grid">
                        <div className="feature-item">
                            <h4>Smart Classification</h4>
                            <p>Instant Easy / Medium / Hard categorization.</p>
                        </div>
                        <div className="feature-item">
                            <h4>Instant Summaries</h4>
                            <p>Understand any email in seconds.</p>
                        </div>
                    </div>
                    <div className="feature-grid">
                        <div className="feature-item">
                            <h4>Role-Based Inbox</h4>
                            <p>Personalized to your work style and priorities.</p>
                        </div>
                        <div className="feature-item">
                            <h4>Secure & Private</h4>
                            <p>Industry-leading encryption and data protection.</p>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="cta">
                    <h2>Ready to work smarter?</h2>
                    <button className="google-login-btn" onClick={handleLogin}>
                        <FaGoogle size={22} />

                        &nbsp; &nbsp; Login with Google
                    </button>
                    <p>No commitments. Cancel anytime.</p>
                </section>

            </div>

            {/* FOOTER */}
            <footer className="footer">
                <p>© {new Date().getFullYear()} Intelligent Email Assistant</p>
            </footer>
        </div>

    );
}
