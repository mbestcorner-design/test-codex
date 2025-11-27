import Layout from '../components/Layout';

const steps = [
  'Connexion ou création de compte',
  'Adresse de livraison et facturation',
  'Mode de livraison',
  'Mode de paiement (Stripe test prêt)',
  'Confirmation et génération de facture',
];

export default function CheckoutPage() {
  return (
    <Layout>
      <h1 className="text-2xl font-bold">Checkout</h1>
      <div className="bg-white p-6 rounded-lg shadow mt-4">
        <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-gray-600">Les règles de paiement et de facturation sont branchées côté API pour la suite.</p>
      </div>
    </Layout>
  );
}
