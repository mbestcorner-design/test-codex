import Layout from '../../components/Layout';
import { useRouter } from 'next/router';

export default function ProductDetail() {
  const router = useRouter();
  const { slug } = router.query;

  return (
    <Layout>
      <p className="text-xs uppercase text-gray-500">Produit</p>
      <h1 className="text-2xl font-bold">Fiche produit : {slug}</h1>
      <div className="mt-4 grid md:grid-cols-2 gap-6 bg-white p-6 rounded-lg shadow">
        <div className="aspect-video bg-gray-100 rounded" />
        <div>
          <p className="text-lg font-semibold">Nom du produit synchronisé</p>
          <p className="text-3xl font-bold text-indigo-600 mt-2">€999.00</p>
          <p className="text-sm text-gray-600 mt-2">Description détaillée et caractéristiques techniques. Prête pour recevoir les données importées automatiquement.</p>
          <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md">Ajouter au panier</button>
        </div>
      </div>
    </Layout>
  );
}
