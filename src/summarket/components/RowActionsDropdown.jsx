import { useCallback, useEffect, useRef, useState } from 'react';

export default function RowActionsDropdown({ onView, onEdit, onDelete }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onDocumentClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('click', onDocumentClick);
    return () => document.removeEventListener('click', onDocumentClick);
  }, []);

  const run = useCallback((handler, event) => {
    event.preventDefault();
    event.stopPropagation();
    setOpen(false);
    handler?.();
  }, []);

  return (
    <div ref={ref} className={`btn-group${open ? ' open show' : ''}`}>
      <button
        type="button"
        className="btn btn-white btn-xs dropdown-toggle"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setOpen((value) => !value);
        }}
      >
        Acciones <span className="caret" />
      </button>
      <ul className="dropdown-menu dropdown-menu-right">
        <li>
          <button type="button" className="dropdown-item" onClick={(event) => run(onView, event)}>
            <i className="fa fa-eye" /> Ver
          </button>
        </li>
        <li>
          <button type="button" className="dropdown-item" onClick={(event) => run(onEdit, event)}>
            <i className="fa fa-pencil" /> Editar
          </button>
        </li>
        <li className="dropdown-divider" />
        <li>
          <button
            type="button"
            className="dropdown-item text-danger"
            onClick={(event) => run(onDelete, event)}
          >
            <i className="fa fa-trash" /> Eliminar
          </button>
        </li>
      </ul>
    </div>
  );
}
