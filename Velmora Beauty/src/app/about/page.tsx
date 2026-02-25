import Image from 'next/image';

export const metadata = {
    title: 'About Velmora Beauty | Luxury Beauty, Curated',
    description: 'Learn about our passion for curating the world\'s finest luxury beauty products.',
};

export default function AboutPage() {
    return (
        <main className="section bg-beige" style={{ minHeight: '80vh' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <h1 className="section-title">About Velmora Beauty</h1>

                <div style={{ marginBottom: '3rem', position: 'relative', height: '400px', width: '100%', borderRadius: '4px', overflow: 'hidden' }}>
                    <Image
                        src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                        alt="Luxury Beauty Inspiration"
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                    />
                </div>

                <div className="content" style={{ fontSize: '1.1rem', color: 'var(--color-text-light)' }}>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Welcome to <strong style={{ color: 'var(--color-black)' }}>Velmora Beauty</strong>, your ultimate destination for curated luxury beauty.
                    </p>
                    <p style={{ marginBottom: '1.5rem' }}>
                        We believe that beauty is an experience—an elegant ritual that empowers and rejuvenates. However, navigating the vast sea of premium skincare, modern beauty tools, and exquisite cosmetics can be overwhelming.
                    </p>
                    <p style={{ marginBottom: '1.5rem' }}>
                        That's why we created Velmora Beauty. We obsessively research, test, and curate only the finest beauty products on the market. Our meticulous selection process ensures that every item featured on our platform meets our stringent standards for quality, efficacy, and aesthetic luxury.
                    </p>
                    <p style={{ marginBottom: '1.5rem' }}>
                        As an affiliate platform, our goal is to guide you to the best products seamlessly. We provide you with the insights, benefits, and inspiration, and give you a direct path to purchase through our trusted partners, like Amazon.
                    </p>
                    <p style={{ marginTop: '3rem', fontStyle: 'italic', textAlign: 'center' }}>
                        Elevate Your Glow with Velmora.
                    </p>
                </div>
            </div>
        </main>
    );
}
