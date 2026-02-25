export const metadata = {
    title: 'Affiliate Disclosure | Velmora Beauty',
    description: 'Affiliate Disclosure for Velmora Beauty.',
};

export default function AffiliateDisclosurePage() {
    return (
        <main className="section bg-bg" style={{ minHeight: '80vh' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <h1 className="section-title">Affiliate Disclosure</h1>

                <div className="content" style={{ color: 'var(--color-text-light)' }}>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Velmora Beauty ("us", "we", or "our") believes in transparency on the web. We are disclosing that we've included certain products and links to those products on this site that we will earn an affiliate commission for any purchases you make.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-black)' }}>Amazon Associates Program</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Velmora Beauty is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
                    </p>

                    <p style={{ marginBottom: '1.5rem' }}>
                        As an Amazon Associate, we earn from qualifying purchases. This means that if you click on the link and purchase an item, we may receive an affiliate commission at no extra cost to you.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-black)' }}>Our Commitment to You</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        We only curate and promote products that we have investigated and truly feel deliver value to you in the realm of luxury beauty. Our primary goal is to provide exceptional curations and recommendations. Earning a commission allows us to keep the site running and continue providing high-quality content.
                    </p>

                    <p style={{ marginBottom: '1.5rem', fontWeight: 'bold', color: 'var(--color-black)' }}>
                        The opinions expressed here are our own and are not necessarily the opinions of nor reflect the views of any merchants we are affiliated with.
                    </p>
                </div>
            </div>
        </main>
    );
}
