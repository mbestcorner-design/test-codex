import Layout from '../../components/Layout';

const orders = [
  { id: 'CMD-1001', status: 'En préparation', total: '€249.00', customer: 'John Doe' },
  { id: 'CMD-1002', status: 'Expédiée', total: '€1299.00', customer: 'Jane Smith' },
];

export default function AdminOrders() {
  return (
    <Layout>
      <p className="text-xs uppercase text-gray-500">Commandes</p>
      <h1 className="text-2xl font-bold">Suivi des commandes</h1>
      <div className="mt-4 bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Client</th>
              <th className="p-3">Total</th>
              <th className="p-3">Statut</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t">
                <td className="p-3">{o.id}</td>
                <td className="p-3">{o.customer}</td>
                <td className="p-3">{o.total}</td>
                <td className="p-3">{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
