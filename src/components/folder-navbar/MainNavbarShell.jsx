import "./MainNavbarShell.css";
import MainNavbar from "./MainNavbar";
function MainNavbarShell({ children, footerContent, showNavbar = true }) {
    return (
        <div className="site-layout">
            {showNavbar && <MainNavbar />}
            {children}
            <footer id="site-footer" className={footerContent ? "site-footer home-footer-section" : "site-footer"}>
                <div className="site-footer-inner">
                    {footerContent}
                    <div className="site-footer-details">
                        <small>© 2026 MyPrimeCV</small>
                        <nav aria-label="Footer">
                            <a href="/#faq">FAQ</a>
                            <a href="/privacy-policy">Privacy Policy</a>
                            <a href="/terms-of-service">Terms of Service</a>
                            <a href="/privacy-policy#contact">Contact</a>
                        </nav>
                    </div>
                </div>
            </footer>
        </div>
    );
}
export default MainNavbarShell;
