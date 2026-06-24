import PageShell from '../../components/PageShell';

export default function WarehousesPage() {
  return (
    <PageShell title="Almacenes" breadcrumb="Core">
      <div className="ibox">
        <div className="ibox-title">
          <h5>Almacenes por sucursal</h5>
        </div>
        <div className="ibox-content">
          <p className="text-muted">
            Módulo <strong>core.warehouses</strong> — Fase 0 del plan. CRUD conectado al API en una
            siguiente iteración.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
