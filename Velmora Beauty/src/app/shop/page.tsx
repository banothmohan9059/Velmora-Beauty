import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata = {
    title: 'Shop All Products | Velmora Beauty',
    description: 'Browse our curated collection of luxury beauty, skincare, and tools.',
};

export default function ShopPage() {
    return (
        <main className="section bg-beige" style={{ minHeight: '80vh' }}>
            <div className="container">
                <h1 className="section-title">All Products</h1>
                <p className="text-center" style={{ marginBottom: '3rem', color: 'var(--color-text-light)' }}>
                    Discover our full selection of luxury beauty essentials, curated just for you.
                </p>
                <div className="product-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </main>
    );
}
