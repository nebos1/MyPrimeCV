import { useEffect } from "react";
import MainNavbarShell from "../components/folder-navbar/MainNavbarShell";
import "./LegalPage.css";

function Terms() {
    return (
        <>
            <section>
                <h2>About MyPrimeCV</h2>
                <p>MyPrimeCV is a free, independent project designed to help users create CVs and motivation letters.</p>
            </section>
            <section>
                <h2>Usage and ownership</h2>
                <p>You are responsible for the information you enter and the documents you create. Your personal content and generated documents remain yours.</p>
                <p>The source code is available on <a href="https://github.com/nebos1/MyPrimeCV">GitHub</a> under the <a href="https://polyformproject.org/licenses/noncommercial/1.0.0">PolyForm Noncommercial License 1.0.0</a>.</p>
            </section>
            <section>
                <h2>Maintenance and availability</h2>
                <p>MyPrimeCV is provided as is, without guarantees of uninterrupted availability or error-free functionality.</p>
                <p>Updates and bug fixes may be released at the developer’s discretion. There is no commitment to ongoing support or future development.</p>
                <p>The project may be modified, discontinued or taken offline at any time.</p>
            </section>
            <section>
                <h2>Responsibility</h2>
                <p>MyPrimeCV does not guarantee employment, interviews or successful job applications. Users are responsible for keeping backups of their documents. Nothing in these terms limits rights that cannot legally be excluded.</p>
            </section>
        </>
    );
}

function Privacy() {
    return (
        <>
            <p>MyPrimeCV is a free, independent project developed and maintained by me, <a href="https://github.com/nebos1">nebos1</a>.</p>
            <section>
                <h2>Your data</h2>
                <p>No account or registration is required. Your CVs, motivation letters and workspace data are stored locally in your browser and are not uploaded to MyPrimeCV servers during normal use.</p>
                <p>Clearing your browser data may permanently remove your documents. We recommend keeping a JSON backup.</p>
            </section>
            <section>
                <h2>Hosting</h2>
                <p>The website is hosted by Render. The hosting provider may process basic technical information, such as IP addresses and browser information, to deliver and protect the website. Read <a href="https://render.com/privacy">Render’s Privacy Policy</a> for details.</p>
            </section>
            <section>
                <h2>Your privacy</h2>
                <p>You remain in control of your locally stored documents and can delete them at any time.</p>
            </section>
            <section id="contact">
                <h2>Contact</h2>
                <p>MyPrimeCV is an independent project I developed to provide a free CV platform.</p>
                <p>For bug reports, feedback or suggestions, visit the project’s GitHub repository.</p>
                <ul>
                    <li><a href="https://github.com/nebos1">GitHub Profile</a></li>
                    <li><a href="https://github.com/nebos1/MyPrimeCV">Source Code</a></li>
                    <li><a href="https://github.com/nebos1/MyPrimeCV/issues">Report an Issue</a></li>
                </ul>
                <p>Feedback and contributions are welcome, but responses, fixes and future updates are not guaranteed.</p>
            </section>
        </>
    );
}

export default function LegalPage({ path }) {
    const isPrivacy = path === "/privacy-policy";

    useEffect(() => {
        if (isPrivacy && window.location.hash === "#contact") {
            document.getElementById("contact")?.scrollIntoView();
        }
    }, [isPrivacy]);

    return (
        <MainNavbarShell showNavbar={false}>
            <main className="legal-page" aria-labelledby="legal-title">
                <h1 id="legal-title">{isPrivacy ? "Privacy Policy" : "Terms of Service"}</h1>
                {isPrivacy ? <Privacy /> : <Terms />}
            </main>
        </MainNavbarShell>
    );
}
