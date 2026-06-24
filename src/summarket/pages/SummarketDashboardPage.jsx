import PageShell from '../components/PageShell';

export default function SummarketDashboardPage() {
  return (
    <PageShell title="Dashboard" breadcrumb="Summarket">
      <div className="row">
        <div className="col-lg-12">
          <div className="ibox">
            <div className="ibox-title">
              <h5>Foundation — Fase 0</h5>
            </div>
            <div className="ibox-content">
              <p>
                Bienvenido al panel operativo de Summarket. Desde aquí accede a Core, Security y los
                módulos que se habiliten según tus permisos.
              </p>
              <ul>
                <li>JWT + RBAC activo</li>
                <li>Menú dinámico desde <code>auth.menus</code></li>
                <li>GraphQL API: <code>ws_summarket</code></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
