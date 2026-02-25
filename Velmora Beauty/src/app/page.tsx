import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getFeaturedProducts, getTrendingProducts, getProductsByCategory } from '@/data/products';
import './HomePage.css';

export default function Home() {
    const featured = getFeaturedProducts();
    const trending = getTrendingProducts();
    const skincare = getProductsByCategory('skincare').slice(0, 4);

    return (
        <main>
            <section className="hero">
                <div className="container hero-content animate-fade-in">
                    <h1>Luxury Beauty, <br /><span className="gold-accent">Curated.</span></h1>
                    <p>Elevate Your Glow with our premium selections of skincare, tools, and modern beauty essentials.</p>
                    <div className="hero-actions">
                        <Link href="/shop" className="btn btn-primary">Shop All Products</Link>
                        <Link href="/categories/skincare" className="btn btn-outline">Explore Skincare</Link>
                    </div>
                </div>
            </section>

            <section className="section bg-beige">
                <div className="container">
                    <h2 className="section-title">Featured Luxury Beauty Products</h2>
                    <div className="product-grid">
                        {featured.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2 className="section-title">Trending Beauty Finds</h2>
                    <div className="product-grid">
                        {trending.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section bg-black text-ivory text-center email-signup">
                <div className="container">
                    <h2>Join the Velmora Exclusive</h2>
                    <p>Subscribe to receive curated beauty updates and exclusive early access.</p>
                    <form className="signup-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Your Email Address" required />
                        <button type="submit" className="btn btn-secondary">Subscribe</button>
                    </form>
                </div>
            </section>
        </main>
    );
}
