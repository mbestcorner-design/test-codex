import Link from 'next/link';
import { ShoppingCartIcon } from '@heroicons/react/24/solid';
import React from 'react';

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-indigo-600">
            smart-ecommerce-automation
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/categories" className="hover:text-indigo-600">
              Catégories
            </Link>
            <Link href="/cart" className="flex items-center gap-1 hover:text-indigo-600">
              <ShoppingCartIcon className="w-5 h-5" />
              Panier
            </Link>
            <Link href="/login" className="px-3 py-1 bg-indigo-600 text-white rounded-md">
              Connexion
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-6xl mx-auto px-4 py-8">{children}</main>
      <footer className="bg-gray-900 text-white py-6 text-center text-sm">© 2024 smart-ecommerce-automation</footer>
    </div>
  );
}
