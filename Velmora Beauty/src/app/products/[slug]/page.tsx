import Image from 'next/image';
import { getProductBySlug, products } from '@/data/products';
import { notFound } from 'next/navigation';
import './ProductDetail.css';

export function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
    const product = getProductBySlug(params.slug);

    if (!product) {
        notFound();
    }

    return (
        <main className="product-detail-page">
            <div className="container">
                <div className="product-detail-grid">
                    <div className="product-image-container">
                        <Image
                            src={product.imageUrl}
                            alt={product.title}
                            width={800}
                            height={1000}
                            className="detail-main-image"
                            priority
                        />
                    </div>

                    <div className="product-info-container">
                        <span className="detail-category">{product.category}</span>
                        <h1 className="detail-title">{product.title}</h1>
                        <p className="detail-short-desc">{product.shortDescription}</p>

                        <div className="detail-description">
                            <h3>Overview</h3>
                            <p>{product.description}</p>
                        </div>

                        <div className="detail-benefits">
                            <h3>Key Benefits</h3>
                            <ul>
                                {product.benefits.map((benefit, idx) => (
                                    <li key={idx}>✓ {benefit}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="detail-who">
                            <h3>Who It's For</h3>
                            <p>{product.whoIsItFor}</p>
                        </div>

                        <div className="detail-actions">
                            <a
                                href={product.affiliateLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary w-full affiliate-btn"
                            >
                                Buy on Amazon
                            </a>
                            <p className="affiliate-disclosure-mini">
                                * We may earn a commission if you purchase through this link.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
