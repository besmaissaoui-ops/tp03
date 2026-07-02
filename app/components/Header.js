"use client";
import Link from 'next/link';
export default function Header() {
return (
<header className="bg-primary text-white p-4">
<nav className="flex justify-center space-x-4">
<Link href="/" className="hover:text-secondary transition-colors duration-300" > Accueil </Link>
<Link href="/products" className="hover:text-secondary transition-colors duration-300" > Produits </Link>
<Link href="/cart" className="hover:text-secondary transition-colors duration-300" > Panier </Link>
<Link href="/clients" className="hover:text-secondary transition-colors duration-300" > Clients </Link>
</nav>
</header>
);
}