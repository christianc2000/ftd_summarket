import PageShell from '../../components/PageShell';

export function createPlaceholderPage({ title, breadcrumb, moduleLabel, phase }) {
  return function PlaceholderPage() {
    return (
      <PageShell title={title} breadcrumb={breadcrumb}>
        <div className="ibox">
          <div className="ibox-title">
            <h5>{title}</h5>
          </div>
          <div className="ibox-content">
            <p className="text-muted">
              Módulo <strong>{moduleLabel}</strong> ({phase}). Vista estática según plan v3; integración
              GraphQL en una siguiente iteración.
            </p>
          </div>
        </div>
      </PageShell>
    );
  };
}
