import { useEffect, useRef } from 'react';
import SummarketDataTable from './SummarketDataTable';
import PageShell from './PageShell';
import RowActionsDropdown from './RowActionsDropdown';
import { ensureGlobalJQuery, initPageContent } from '../../utils/pagePlugins';

function defaultCrudHandler(action, entityLabel, row) {
  const name = row?.name || row?.legalName || row?.code || row?.id || 'registro';
  window.alert(`${action}: ${entityLabel} — ${name}`);
}

export default function CrudListPage({
  title,
  breadcrumb,
  entityLabel,
  columns,
  rows,
  onCreate,
  onView,
  onEdit,
  onDelete,
}) {
  const iboxRef = useRef(null);
  const handleCreate = onCreate ?? (() => defaultCrudHandler('Crear', entityLabel));
  const handleView = onView ?? ((row) => defaultCrudHandler('Ver', entityLabel, row));
  const handleEdit = onEdit ?? ((row) => defaultCrudHandler('Editar', entityLabel, row));
  const handleDelete = onDelete ?? ((row) => defaultCrudHandler('Eliminar', entityLabel, row));

  useEffect(() => {
    const closeDropdowns = (event) => {
      if (!event.target.closest('.btn-group')) {
        document.querySelectorAll('.summarket-crud-table .btn-group.open').forEach((node) => {
          node.classList.remove('open', 'show');
        });
      }
    };
    document.addEventListener('click', closeDropdowns);
    return () => document.removeEventListener('click', closeDropdowns);
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      await ensureGlobalJQuery();
      if (!cancelled && iboxRef.current) {
        initPageContent(iboxRef.current);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [title, rows.length]);

  return (
    <PageShell title={title} breadcrumb={breadcrumb}>
      <div className="row">
        <div className="col-lg-12">
          <div ref={iboxRef} className="ibox summarket-crud-table">
            <div className="ibox-title">
              <h5>{title}</h5>
              <div className="ibox-tools">
                <button type="button" className="btn btn-primary btn-sm" onClick={handleCreate}>
                  <i className="fa fa-plus" /> Nuevo {entityLabel}
                </button>
                <a className="collapse-link" href="#">
                  <i className="fa fa-chevron-up" />
                </a>
                <a className="dropdown-toggle" data-toggle="dropdown" href="#">
                  <i className="fa fa-wrench" />
                </a>
                <ul className="dropdown-menu dropdown-user">
                  <li>
                    <span className="dropdown-item text-muted">Exportar — próximamente</span>
                  </li>
                </ul>
                <a className="close-link" href="#">
                  <i className="fa fa-times" />
                </a>
              </div>
            </div>
            <div className="ibox-content">
              <SummarketDataTable dataKey={rows.length}>
                <thead>
                  <tr>
                    {columns.map((column) => (
                      <th key={column.key}>{column.label}</th>
                    ))}
                    <th className="text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, index) => (
                    <tr key={row.id} className={index % 2 === 0 ? 'gradeX' : 'gradeA'}>
                      {columns.map((column) => (
                        <td key={column.key} className={column.center ? 'center' : undefined}>
                          {column.render ? column.render(row) : row[column.key]}
                        </td>
                      ))}
                      <td className="text-right">
                        <RowActionsDropdown
                          onView={() => handleView(row)}
                          onEdit={() => handleEdit(row)}
                          onDelete={() => handleDelete(row)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </SummarketDataTable>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
