import Layout from '../components/Layout';

export default function CartPage() {
  return (
    <Layout>
      <h1 className="text-2xl font-bold">Panier</h1>
      <div className="mt-4 bg-white p-6 rounded-lg shadow">
        <p className="text-sm text-gray-600">Le panier est connecté au tunnel de commande : adresses, livraison, paiement.</p>
        <div className="mt-4 flex justify-between text-sm font-semibold">
          <span>Sous-total</span>
          <span>€0.00</span>
        </div>
        <div className="mt-2 flex justify-between text-sm font-semibold">
          <span>Frais de livraison</span>
          <span>€0.00</span>
        </div>
        <div className="mt-4 flex justify-between text-lg font-bold">
          <span>Total TTC</span>
          <span>€0.00</span>
        </div>
        <button className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded-md">Passer au paiement</button>
      </div>
    </Layout>
  );
}
