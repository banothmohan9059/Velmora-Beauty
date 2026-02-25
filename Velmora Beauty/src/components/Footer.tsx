import Link from 'next/link';
import './Footer.css';
return (
    <footer className="footer bg-black">
        <div className="container footer-container">
            <div className="footer-brand">
                <h2 className="gold-accent">Velmora Beauty</h2>
                <p>Luxury Beauty, Curated.</p>
            </div>
            <div className="footer-links">
                <div>
                    <h3>Shop</h3>
                    <ul>
                        <li><Link href="/shop">All Products</Link></li>
                        <li><Link href="/categories/skincare">Skincare</Link></li>
                        <li><Link href="/categories/tools">Beauty Tools</Link></li>
                        <li><Link href="/categories/hair">Hair Care</Link></li>
                    </ul>
                </div>
                <div>
                    <h3>Company</h3>
                    <ul>
                        <li><Link href="/about">About Us</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h3>Legal</h3>
                    <ul>
                        <li><Link href="/privacy">Privacy Policy</Link></li>
                        <li><Link href="/disclosure">Affiliate Disclosure</Link></li>
                    </ul>
                </div>
            </div>
        </div>
        <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Velmora Beauty. All rights reserved.</p>
            <p className="disclosure-text">Velmora Beauty is a participant in affiliate programs. We may earn a commission on qualifying purchases.</p>
        </div>
    </footer>
);
}
