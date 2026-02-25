export const metadata = {
    title: 'Contact Us | Velmora Beauty',
    description: 'Get in touch with the Velmora Beauty team.',
};

export default function ContactPage() {
    return (
        <main className="section bg-beige" style={{ minHeight: '80vh' }}>
            <div className="container" style={{ maxWidth: '600px' }}>
                <h1 className="section-title">Contact Us</h1>

                <p className="text-center" style={{ marginBottom: '2rem', color: 'var(--color-text-light)' }}>
                    Have a question about a product we've featured? Want to suggest a luxury beauty item for our curation team? Drop us a line below.
                </p>

                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="name" style={{ fontWeight: '500', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Name</label>
                        <input type="text" id="name" required style={{ padding: '1rem', border: '1px solid var(--color-border)', fontFamily: 'var(--font-inter)' }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="email" style={{ fontWeight: '500', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Email</label>
                        <input type="email" id="email" required style={{ padding: '1rem', border: '1px solid var(--color-border)', fontFamily: 'var(--font-inter)' }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="message" style={{ fontWeight: '500', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Message</label>
                        <textarea id="message" rows={5} required style={{ padding: '1rem', border: '1px solid var(--color-border)', fontFamily: 'var(--font-inter)', resize: 'vertical' }}></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary w-full" style={{ marginTop: '1rem' }}>
                        Send Message
                    </button>
                </form>
            </div>
        </main>
    );
}
