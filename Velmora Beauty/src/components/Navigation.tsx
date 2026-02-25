import Link from 'next/link';
import './Navigation.css';

export default function Navigation() {
    return (
        <header className="navbar">
            <div className="container nav-container">
                <Link href="/" className="logo">
                    Velmora Beauty
                </Link>
                <nav className="nav-links">
                    <Link href="/shop">Shop</Link>
                    <Link href="/categories/skincare">Skincare</Link>
                    <Link href="/about">About</Link>
                    <Link href="/contact">Contact</Link>
                </nav>
            </div>
        </header>
    );
}
