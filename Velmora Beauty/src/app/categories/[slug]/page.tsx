import ProductCard from '@/components/ProductCard';
import { getProductsByCategory, products } from '@/data/products';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
    const categories = Array.from(new Set(products.map(p => p.category.toLowerCase().replace(/\s+/g, '-'))));
    return categories.map(slug => ({ slug }));
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
    const { slug } = params;
    const categoryProducts = getProductsByCategory(slug);

    if (categoryProducts.length === 0) {
        notFound();
    }

    const categoryName = categoryProducts[0].category;

    return (
        <main className="section bg-beige" style={{ minHeight: '80vh' }}>
            <div className="container">
                <h1 className="section-title">{categoryName}</h1>
                <div className="product-grid">
                    {categoryProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </main>
    );
}
