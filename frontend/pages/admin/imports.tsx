import Layout from '../../components/Layout';

const jobs = [
  { supplier: 'Supplier JSON', status: 'Prêt', frequency: 'Quotidien' },
  { supplier: 'API partenaire', status: 'Bientôt', frequency: 'Planifié' },
];

export default function AdminImports() {
  return (
    <Layout>
      <p className="text-xs uppercase text-gray-500">Automatisation</p>
      <h1 className="text-2xl font-bold">Imports fournisseurs</h1>
      <div className="mt-4 space-y-4">
        {jobs.map((job) => (
          <div key={job.supplier} className="bg-white p-4 rounded-lg shadow flex items-center justify-between">
            <div>
              <p className="font-semibold">{job.supplier}</p>
              <p className="text-sm text-gray-600">Fréquence : {job.frequency}</p>
            </div>
            <button className="px-3 py-2 bg-indigo-600 text-white rounded">Lancer l'import</button>
          </div>
        ))}
      </div>
      <div className="mt-6 bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-sm text-indigo-700">
        La tâche planifiée s'appuie sur un endpoint /api/v1/imports et un cron configuré côté backend.
      </div>
    </Layout>
  );
}
