import { useEffect, useState } from 'react';
import { AUTH_QUERIES, graphqlRequest } from '../../api/graphqlClient';
import { useAuth } from '../../auth/AuthContext';
import PageShell from '../../components/PageShell';
import SummarketDataTable from '../../components/SummarketDataTable';

export default function BranchesPage() {
  const { accessToken } = useAuth();
  const [branches, setBranches] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    graphqlRequest(AUTH_QUERIES.branches, {}, accessToken)
      .then((data) => setBranches(data.branches ?? []))
      .catch((err) => setError(err.message));
  }, [accessToken]);

  return (
    <PageShell title="Sucursales" breadcrumb="Core">
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="ibox">
        <div className="ibox-title">
          <h5>Sucursales</h5>
        </div>
        <div className="ibox-content">
          <SummarketDataTable dataKey={branches.length}>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Empresa</th>
                <th>Dirección</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {branches.map((branch) => (
                <tr key={branch.id}>
                  <td>{branch.name}</td>
                  <td>{branch.companyId}</td>
                  <td>{branch.address ?? '—'}</td>
                  <td>{branch.status}</td>
                </tr>
              ))}
            </tbody>
          </SummarketDataTable>
        </div>
      </div>
    </PageShell>
  );
}
