import { useEffect, useRef } from 'react';
import { ensureGlobalJQuery } from '../../utils/pagePlugins';

const loadedAssets = {};

function loadAsset(tag, attrs) {
  const key = `${tag}:${attrs.href || attrs.src}`;
  if (loadedAssets[key]) {
    return loadedAssets[key];
  }

  loadedAssets[key] = new Promise((resolve) => {
    const element = document.createElement(tag);
    Object.entries(attrs).forEach(([name, value]) => {
      element.setAttribute(name, value);
    });
    element.onload = () => resolve();
    element.onerror = () => resolve();
    document.head.appendChild(element);
  });

  return loadedAssets[key];
}

function loadDataTablesAssets() {
  return Promise.all([
    loadAsset('link', { rel: 'stylesheet', href: '/css/plugins/dataTables/datatables.min.css' }),
    loadAsset('script', { src: '/js/plugins/dataTables/datatables.min.js' }),
    loadAsset('script', { src: '/js/plugins/dataTables/dataTables.bootstrap4.min.js' }),
  ]);
}

export default function SummarketDataTable({ children, dataKey = 0, pageLength = 25 }) {
  const tableRef = useRef(null);

  useEffect(() => {
    let dataTable = null;
    let cancelled = false;

    (async () => {
      await ensureGlobalJQuery();
      await loadDataTablesAssets();
      if (cancelled || !tableRef.current || !window.jQuery?.fn?.DataTable) {
        return;
      }

      const $table = window.jQuery(tableRef.current);
      if (window.jQuery.fn.DataTable.isDataTable(tableRef.current)) {
        $table.DataTable().destroy();
      }

      dataTable = $table.DataTable({
        pageLength,
        responsive: true,
        dom: 'lTfgitp',
        columnDefs: [{ orderable: false, targets: -1 }],
        language: {
          search: 'Buscar:',
          lengthMenu: 'Mostrar _MENU_ registros',
          info: 'Mostrando _START_ a _END_ de _TOTAL_',
          paginate: {
            first: 'Primero',
            last: 'Último',
            next: 'Siguiente',
            previous: 'Anterior',
          },
          zeroRecords: 'No hay registros',
          emptyTable: 'No hay datos disponibles',
        },
      });
    })();

    return () => {
      cancelled = true;
      if (dataTable) {
        dataTable.destroy();
      }
    };
  }, [dataKey, pageLength]);

  return (
    <div className="table-responsive">
      <table
        ref={tableRef}
        className="table table-striped table-bordered table-hover dataTables-example"
      >
        {children}
      </table>
    </div>
  );
}
