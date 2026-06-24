import { useEffect, useState } from 'react';
import { AUTH_QUERIES, graphqlRequest } from '../../api/graphqlClient';
import { useAuth } from '../../auth/AuthContext';
import PageShell from '../../components/PageShell';
import SummarketDataTable from '../../components/SummarketDataTable';

export default function CompaniesPage() {
  const { accessToken } = useAuth();
  const [companies, setCompanies] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    graphqlRequest(AUTH_QUERIES.companies, {}, accessToken)
      .then((data) => setCompanies(data.companies ?? []))
      .catch((err) => setError(err.message));
  }, [accessToken]);

  return (
    <PageShell title="Empresas" breadcrumb="Core">
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="ibox">
        <div className="ibox-title">
          <h5>Empresas</h5>
        </div>
        <div className="ibox-content">
          <SummarketDataTable dataKey={companies.length}>
            <thead>
              <tr>
                <th>Razón social</th>
                <th>NIT / Tax ID</th>
                <th>País</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((company) => (
                <tr key={company.id}>
                  <td>{company.legalName}</td>
                  <td>{company.taxId}</td>
                  <td>{company.countryCode}</td>
                  <td>{company.status}</td>
                </tr>
              ))}
            </tbody>
          </SummarketDataTable>
        </div>
      </div>
    </PageShell>
  );
}
