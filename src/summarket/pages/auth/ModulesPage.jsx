import { useEffect, useState } from 'react';
import { AUTH_QUERIES, graphqlRequest } from '../../api/graphqlClient';
import { useAuth } from '../../auth/AuthContext';
import PageShell from '../../components/PageShell';
import SummarketDataTable from '../../components/SummarketDataTable';

export default function ModulesPage() {
  const { accessToken } = useAuth();
  const [modules, setModules] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    graphqlRequest(AUTH_QUERIES.modules, {}, accessToken)
      .then((data) => setModules(data.modules ?? []))
      .catch((err) => setError(err.message));
  }, [accessToken]);

  return (
    <PageShell title="Módulos" breadcrumb="Seguridad">
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="ibox">
        <div className="ibox-title">
          <h5>Módulos del sistema</h5>
        </div>
        <div className="ibox-content">
          <SummarketDataTable dataKey={modules.length}>
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Orden</th>
              </tr>
            </thead>
            <tbody>
              {modules.map((module) => (
                <tr key={module.id}>
                  <td><code>{module.code}</code></td>
                  <td>{module.name}</td>
                  <td>{module.description ?? '—'}</td>
                  <td>{module.sortOrder}</td>
                </tr>
              ))}
            </tbody>
          </SummarketDataTable>
        </div>
      </div>
    </PageShell>
  );
}
