export default function Footer() {
    return (
        <footer className="footer" id="contact">
            <div className="inner footer-inner">
                <a className="logo" href="#top">
                    <strong>PARK SOO YOUNG</strong>
                    <span>Creative Portfolio</span>
                </a>
                <nav className="footer-nav">
                    <a href="#work">Work</a>
                    <a href="#profile">Profile</a>
                    <a href="#project">Project</a>
                    <a href="#contact">Contact</a>
                </nav>
                <div className="footer-right">
                    <div className="sns">

                        <span><img alt="YouTube" src="/img/icon_youtube_w.png" /></span>
                        <span role="img" aria-label="카카오톡">
                            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                                <path fill="#FEE500" d="M12 3.25c-5.11 0-9.25 3.31-9.25 7.39 0 2.65 1.81 4.98 4.52 6.24l-.94 3.1a.43.43 0 0 0 .63.49l4.04-2.18c.33.04.66.06 1 .06 5.11 0 9.25-3.31 9.25-7.39S17.11 3.25 12 3.25Z" />
                                <text x="12" y="12.4" textAnchor="middle" fill="#191919" fontSize="4.1" fontWeight="700">TALK</text>
                            </svg>
                        </span>
                        <span role="img" aria-label="메일">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <rect x="2.75" y="4.75" width="18.5" height="14.5" rx="2" stroke="white" strokeWidth="1.7" />
                                <path d="m4 7 8 6 8-6" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </div>
                    <small>© 2026 PARK SOO YOUNG. All rights reserved.</small>
                </div>
            </div>
        </footer>
    );
}