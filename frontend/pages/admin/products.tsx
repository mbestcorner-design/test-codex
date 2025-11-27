import Layout from '../../components/Layout';
import Link from 'next/link';

const mockProducts = [
  { name: 'Smartphone Alpha', sku: 'SUP-001', stock: 25, price: '€499.00' },
  { name: 'Casque Audio Pro', sku: 'SUP-002', stock: 50, price: '€129.00' },
];

export default function AdminProducts() {
  return (
    <Layout>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase text-gray-500">Catalogue</p>
          <h1 className="text-2xl font-bold">Produits</h1>
        </div>
        <Link href="/admin/imports" className="text-sm text-indigo-600">Importer automatiquement</Link>
      </div>
      <table className="mt-6 w-full bg-white rounded-lg shadow overflow-hidden text-sm">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-3">Nom</th>
            <th className="p-3">SKU</th>
            <th className="p-3">Stock</th>
            <th className="p-3">Prix</th>
          </tr>
        </thead>
        <tbody>
          {mockProducts.map((p) => (
            <tr key={p.sku} className="border-t">
              <td className="p-3">{p.name}</td>
              <td className="p-3">{p.sku}</td>
              <td className="p-3">{p.stock}</td>
              <td className="p-3">{p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
}
