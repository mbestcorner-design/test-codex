import Layout from '../components/Layout';
import Link from 'next/link';

const featured = [
  { title: 'Smartphones populaires', description: 'Découvrez nos modèles les plus demandés.', href: '/categories?type=smartphones' },
  { title: 'Nouveautés PC portables', description: 'Sélection mise à jour automatiquement via les fournisseurs.', href: '/categories?type=pc' },
  { title: 'Accessoires en promo', description: 'Câbles, chargeurs et audio au meilleur prix.', href: '/categories?type=accessoires' },
];

export default function HomePage() {
  return (
    <Layout>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 bg-indigo-600 text-white p-6 rounded-xl shadow">
          <p className="uppercase text-xs tracking-widest">Automatisation</p>
          <h1 className="text-3xl font-bold mt-2">Import automatique, stocks et tarifs à jour</h1>
          <p className="mt-3 text-sm">Pilotez vos fournisseurs, vos marges et vos commandes depuis une seule plateforme.</p>
          <div className="mt-4 flex gap-3">
            <Link href="/admin" className="bg-white text-indigo-700 px-4 py-2 rounded-md font-medium">
              Tableau de bord
            </Link>
            <Link href="/categories" className="border border-white px-4 py-2 rounded-md font-medium">
              Voir le catalogue
            </Link>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Prêt pour le paiement</h2>
          <p className="text-sm text-gray-600 mt-2">Structure prête pour Stripe en mode test et modes de paiement additionnels.</p>
          <ul className="mt-4 space-y-2 text-sm text-gray-700 list-disc list-inside">
            <li>Modes multiples (CB, COD bientôt)</li>
            <li>Facturation PDF automatique</li>
            <li>Notifications e-mail programmées</li>
          </ul>
        </div>
      </div>

      <section className="mt-10">
        <h3 className="text-xl font-semibold mb-4">Mises en avant</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {featured.map((item) => (
            <Link key={item.title} href={item.href} className="block bg-white p-4 rounded-lg shadow hover:shadow-md transition">
              <h4 className="font-semibold text-indigo-700">{item.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
