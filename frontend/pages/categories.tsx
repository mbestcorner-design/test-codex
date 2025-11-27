import Layout from '../components/Layout';
import Link from 'next/link';

const categories = [
  { name: 'Smartphones', slug: 'smartphones', description: 'Apple, Samsung, Xiaomi, etc.' },
  { name: 'PC & Laptops', slug: 'pc', description: 'Machines prêtes pour la bureautique ou le gaming.' },
  { name: 'Accessoires', slug: 'accessoires', description: 'Audio, chargeurs, câbles et périphériques.' },
];

export default function CategoryPage() {
  return (
    <Layout>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase text-gray-500">Catalogue</p>
          <h1 className="text-2xl font-bold">Catégories principales</h1>
          <p className="text-sm text-gray-600">Synchronisées avec les fournisseurs et prêtes pour le SEO.</p>
        </div>
        <Link href="/admin/products" className="text-sm text-indigo-600">Accès admin</Link>
      </div>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {categories.map((cat) => (
          <Link key={cat.slug} href={`/categories/${cat.slug}`} className="bg-white p-4 rounded-lg shadow hover:shadow-md">
            <h3 className="font-semibold">{cat.name}</h3>
            <p className="text-sm text-gray-600">{cat.description}</p>
          </Link>
        ))}
      </div>
    </Layout>
  );
}
