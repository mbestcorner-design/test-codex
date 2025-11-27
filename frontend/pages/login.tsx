import Layout from '../components/Layout';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <Layout>
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
        <h1 className="text-xl font-bold">Connexion</h1>
        <p className="text-sm text-gray-600">Utilisez vos identifiants pour gérer vos commandes.</p>
        <form className="mt-4 space-y-3">
          <input className="w-full border rounded px-3 py-2" placeholder="Email" />
          <input className="w-full border rounded px-3 py-2" placeholder="Mot de passe" type="password" />
          <button className="w-full bg-indigo-600 text-white py-2 rounded">Se connecter</button>
        </form>
        <p className="text-sm text-gray-600 mt-3">
          Nouveau client ? <Link href="/register" className="text-indigo-600">Créer un compte</Link>
        </p>
      </div>
    </Layout>
  );
}
