import Layout from '../components/Layout';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <Layout>
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
        <h1 className="text-xl font-bold">Création de compte</h1>
        <p className="text-sm text-gray-600">Accédez au suivi des commandes et aux factures.</p>
        <form className="mt-4 space-y-3">
          <input className="w-full border rounded px-3 py-2" placeholder="Nom complet" />
          <input className="w-full border rounded px-3 py-2" placeholder="Email" />
          <input className="w-full border rounded px-3 py-2" placeholder="Mot de passe" type="password" />
          <button className="w-full bg-indigo-600 text-white py-2 rounded">Créer mon compte</button>
        </form>
        <p className="text-sm text-gray-600 mt-3">
          Déjà inscrit ? <Link href="/login" className="text-indigo-600">Se connecter</Link>
        </p>
      </div>
    </Layout>
  );
}
