import Layout from '../../components/Layout';
import Link from 'next/link';

const metrics = [
  { label: 'CA du mois', value: '€120,000' },
  { label: 'Commandes du jour', value: '32' },
  { label: 'Stock bas', value: '8 alertes' },
];

export default function AdminDashboard() {
  return (
    <Layout>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase text-gray-500">Administration</p>
          <h1 className="text-2xl font-bold">Tableau de bord</h1>
        </div>
        <Link href="/admin/imports" className="text-sm text-indigo-600">Importer des produits</Link>
      </div>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white p-4 rounded-lg shadow">
            <p className="text-sm text-gray-500">{m.label}</p>
            <p className="text-2xl font-bold">{m.value}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
