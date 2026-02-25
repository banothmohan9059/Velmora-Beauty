export const metadata = {
    title: 'Privacy Policy | Velmora Beauty',
    description: 'Privacy Policy for Velmora Beauty.',
};

export default function PrivacyPolicyPage() {
    return (
        <main className="section bg-bg" style={{ minHeight: '80vh' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <h1 className="section-title">Privacy Policy</h1>

                <div className="content" style={{ color: 'var(--color-text-light)' }}>
                    <p style={{ marginBottom: '1.5rem' }}>Last updated: {new Date().toLocaleDateString()}</p>

                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-black)' }}>1. Introduction</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Welcome to Velmora Beauty. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you about how we look after your personal data when you visit our website.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-black)' }}>2. Data We Collect</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        We only collect data necessary to provide our services and communicate with you, such as your email address when you voluntarily sign up for our newsletter.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-black)' }}>3. Affiliate Links & Cookies</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        We use affiliate links which mean we may earn a small commission if you click through and make a purchase. These links may use cookies to track referral data to properly credit Velmora Beauty for the sale. These external sites, such as Amazon, have their own privacy policies evaluating how they handle cookies and data tracking.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-black)' }}>4. Third-Party Links</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        This website includes links to third-party websites, plug-ins, and applications. Clicking on those links or enabling those connections may allow third parties to collect or share data about you. We do not control these third-party websites and are not responsible for their privacy statements.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-black)' }}>5. Contact Details</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        If you have any questions about this privacy policy or our privacy practices, please contact us via our Contact Page.
                    </p>
                </div>
            </div>
        </main>
    );
}
