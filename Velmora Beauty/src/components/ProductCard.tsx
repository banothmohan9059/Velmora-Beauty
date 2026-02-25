import Image from 'next/image';
import Link from 'next/link';
import './ProductCard.css';
import { Product } from '@/data/products';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="product-card fade-in">
            <Link href={`/products/${product.slug}`} className="product-card-image">
                <Image
                    src={product.imageUrl}
                    alt={product.title}
                    width={400}
                    height={500}
                    className="product-image"
                />
                <div className="product-card-overlay">
                    <span>View Details</span>
                </div>
            </Link>
            <div className="product-card-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-title">
                    <Link href={`/products/${product.slug}`}>{product.title}</Link>
                </h3>
                <p className="product-desc">{product.shortDescription}</p>
                <div className="product-card-actions">
                    <Link href={`/products/${product.slug}`} className="btn-link">Learn More</Link>
                </div>
            </div>
        </div>
    );
}
