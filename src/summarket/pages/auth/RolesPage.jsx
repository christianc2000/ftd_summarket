import { useEffect, useState } from 'react';
import { AUTH_QUERIES, graphqlRequest } from '../../api/graphqlClient';
import { useAuth } from '../../auth/AuthContext';
import PageShell from '../../components/PageShell';
import SummarketDataTable from '../../components/SummarketDataTable';

export default function RolesPage() {
  const { accessToken } = useAuth();
  const [roles, setRoles] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    graphqlRequest(AUTH_QUERIES.roles, {}, accessToken)
      .then((data) => setRoles(data.roles ?? []))
      .catch((err) => setError(err.message));
  }, [accessToken]);

  return (
    <PageShell title="Roles" breadcrumb="Seguridad">
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="ibox">
        <div className="ibox-title">
          <h5>Perfiles de rol</h5>
        </div>
        <div className="ibox-content">
          <SummarketDataTable dataKey={roles.length}>
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Sistema</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((role) => (
                <tr key={role.id}>
                  <td><code>{role.code}</code></td>
                  <td>{role.name}</td>
                  <td>{role.description ?? '—'}</td>
                  <td>{role.systemRole ? 'Sí' : 'No'}</td>
                </tr>
              ))}
            </tbody>
          </SummarketDataTable>
        </div>
      </div>
    </PageShell>
  );
}
