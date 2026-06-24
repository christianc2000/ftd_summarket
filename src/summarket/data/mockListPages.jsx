/** Datos estáticos de demostración para listados Summarket (plan v3). */

const statusActive = (value) => (
  <span className={`label ${value === 'Activo' || value === 1 ? 'label-primary' : 'label-default'}`}>
    {value === 1 ? 'Activo' : value}
  </span>
);

export const companiesListConfig = {
  title: 'Empresas',
  breadcrumb: 'Core',
  entityLabel: 'empresa',
  columns: [
    { key: 'legalName', label: 'Razón social' },
    { key: 'taxId', label: 'NIT / Tax ID' },
    { key: 'countryCode', label: 'País' },
    { key: 'status', label: 'Estado', render: (row) => statusActive(row.status) },
  ],
  rows: [
    { id: '1', legalName: 'Summarket S.R.L.', taxId: '1234567001', countryCode: 'BO', status: 'Activo' },
    { id: '2', legalName: 'Distribuidora Andina', taxId: '9876543002', countryCode: 'BO', status: 'Activo' },
    { id: '3', legalName: 'Comercial del Sur', taxId: '5554443003', countryCode: 'BO', status: 'Inactivo' },
  ],
};

export const branchesListConfig = {
  title: 'Sucursales',
  breadcrumb: 'Core',
  entityLabel: 'sucursal',
  columns: [
    { key: 'name', label: 'Nombre' },
    { key: 'company', label: 'Empresa' },
    { key: 'address', label: 'Dirección' },
    { key: 'status', label: 'Estado', render: (row) => statusActive(row.status) },
  ],
  rows: [
    { id: '1', name: 'Casa matriz', company: 'Summarket S.R.L.', address: 'Av. Principal 100', status: 'Activo' },
    { id: '2', name: 'Sucursal Norte', company: 'Summarket S.R.L.', address: 'Zona Norte, calle 5', status: 'Activo' },
    { id: '3', name: 'Depósito Sur', company: 'Distribuidora Andina', address: 'Km 12 carretera sur', status: 'Activo' },
  ],
};

export const warehousesListConfig = {
  title: 'Almacenes',
  breadcrumb: 'Core',
  entityLabel: 'almacén',
  columns: [
    { key: 'name', label: 'Nombre' },
    { key: 'branch', label: 'Sucursal' },
    { key: 'type', label: 'Tipo' },
    { key: 'status', label: 'Estado', render: (row) => statusActive(row.status) },
  ],
  rows: [
    { id: '1', name: 'Almacén central', branch: 'Casa matriz', type: 'Principal', status: 'Activo' },
    { id: '2', name: 'Bodega Norte', branch: 'Sucursal Norte', type: 'Secundario', status: 'Activo' },
  ],
};

export const usersListConfig = {
  title: 'Usuarios',
  breadcrumb: 'Seguridad',
  entityLabel: 'usuario',
  columns: [
    { key: 'email', label: 'Email' },
    { key: 'displayName', label: 'Nombre' },
    { key: 'role', label: 'Rol' },
    { key: 'status', label: 'Estado', render: (row) => statusActive(row.status) },
  ],
  rows: [
    { id: '1', email: 'admin@summarket.local', displayName: 'Administrador', role: 'admin', status: 'Activo' },
    { id: '2', email: 'cajero@summarket.local', displayName: 'Cajero POS', role: 'cashier', status: 'Activo' },
    { id: '3', email: 'compras@summarket.local', displayName: 'Compras', role: 'purchases', status: 'Activo' },
  ],
};

export const rolesListConfig = {
  title: 'Roles',
  breadcrumb: 'Seguridad',
  entityLabel: 'rol',
  columns: [
    { key: 'code', label: 'Código', render: (row) => <code>{row.code}</code> },
    { key: 'name', label: 'Nombre' },
    { key: 'description', label: 'Descripción' },
    { key: 'system', label: 'Sistema' },
  ],
  rows: [
    { id: '1', code: 'admin', name: 'Administrador', description: 'Acceso total', system: 'Sí' },
    { id: '2', code: 'manager', name: 'Gerente', description: 'Operaciones y reportes', system: 'Sí' },
    { id: '3', code: 'cashier', name: 'Cajero', description: 'POS y caja', system: 'No' },
  ],
};

export const modulesListConfig = {
  title: 'Módulos',
  breadcrumb: 'Seguridad',
  entityLabel: 'módulo',
  columns: [
    { key: 'code', label: 'Código', render: (row) => <code>{row.code}</code> },
    { key: 'name', label: 'Nombre' },
    { key: 'description', label: 'Descripción' },
    { key: 'sortOrder', label: 'Orden' },
  ],
  rows: [
    { id: '1', code: 'dashboard', name: 'Dashboard', description: 'Panel principal', sortOrder: 10 },
    { id: '2', code: 'core', name: 'Core', description: 'Empresas y sucursales', sortOrder: 20 },
    { id: '3', code: 'auth', name: 'Auth', description: 'Seguridad y RBAC', sortOrder: 30 },
    { id: '4', code: 'products', name: 'Products', description: 'Catálogo', sortOrder: 40 },
    { id: '5', code: 'inventory', name: 'Inventory', description: 'Stock y movimientos', sortOrder: 50 },
    { id: '6', code: 'purchases', name: 'Purchases', description: 'Compras', sortOrder: 60 },
    { id: '7', code: 'treasury', name: 'Treasury', description: 'Cajas y tesorería', sortOrder: 70 },
    { id: '8', code: 'sales', name: 'Sales', description: 'Ventas y POS', sortOrder: 80 },
  ],
};

export const permissionsListConfig = {
  title: 'Permisos',
  breadcrumb: 'Seguridad',
  entityLabel: 'permiso',
  columns: [
    { key: 'code', label: 'Código', render: (row) => <code>{row.code}</code> },
    { key: 'module', label: 'Módulo' },
    { key: 'name', label: 'Nombre' },
    { key: 'action', label: 'Acción' },
  ],
  rows: [
    { id: '1', code: 'core.company.view', module: 'core', name: 'Ver empresas', action: 'view' },
    { id: '2', code: 'core.company.create', module: 'core', name: 'Crear empresas', action: 'create' },
    { id: '3', code: 'sales.pos.register', module: 'sales', name: 'Registrar venta POS', action: 'create' },
    { id: '4', code: 'treasury.session.open', module: 'treasury', name: 'Abrir sesión de caja', action: 'create' },
    { id: '5', code: 'auth.menu.view', module: 'auth', name: 'Ver menús', action: 'view' },
  ],
};

export const productsCatalogListConfig = {
  title: 'Catálogo',
  breadcrumb: 'Productos',
  entityLabel: 'producto',
  columns: [
    { key: 'sku', label: 'SKU' },
    { key: 'name', label: 'Nombre' },
    { key: 'category', label: 'Categoría' },
    { key: 'price', label: 'Precio' },
    { key: 'status', label: 'Estado', render: (row) => statusActive(row.status) },
  ],
  rows: [
    { id: '1', sku: 'PRD-001', name: 'Arroz premium 1kg', category: 'Abarrotes', price: 'Bs. 18.50', status: 'Activo' },
    { id: '2', sku: 'PRD-002', name: 'Aceite vegetal 900ml', category: 'Abarrotes', price: 'Bs. 24.00', status: 'Activo' },
    { id: '3', sku: 'PRD-003', name: 'Detergente líquido', category: 'Limpieza', price: 'Bs. 32.00', status: 'Activo' },
    { id: '4', sku: 'PRD-004', name: 'Agua mineral 2L', category: 'Bebidas', price: 'Bs. 6.50', status: 'Activo' },
  ],
};

export const productsCategoriesListConfig = {
  title: 'Categorías',
  breadcrumb: 'Productos',
  entityLabel: 'categoría',
  columns: [
    { key: 'code', label: 'Código' },
    { key: 'name', label: 'Nombre' },
    { key: 'parent', label: 'Padre' },
    { key: 'status', label: 'Estado', render: (row) => statusActive(row.status) },
  ],
  rows: [
    { id: '1', code: 'CAT-ABAR', name: 'Abarrotes', parent: '—', status: 'Activo' },
    { id: '2', code: 'CAT-BEB', name: 'Bebidas', parent: '—', status: 'Activo' },
    { id: '3', code: 'CAT-LIMP', name: 'Limpieza', parent: '—', status: 'Activo' },
    { id: '4', code: 'CAT-LACT', name: 'Lácteos', parent: 'Abarrotes', status: 'Activo' },
  ],
};

export const productsUnitsListConfig = {
  title: 'Unidades de medida',
  breadcrumb: 'Productos',
  entityLabel: 'unidad',
  columns: [
    { key: 'code', label: 'Código' },
    { key: 'name', label: 'Nombre' },
    { key: 'symbol', label: 'Símbolo' },
    { key: 'base', label: 'Base' },
  ],
  rows: [
    { id: '1', code: 'UN', name: 'Unidad', symbol: 'u', base: 'Sí' },
    { id: '2', code: 'KG', name: 'Kilogramo', symbol: 'kg', base: 'Sí' },
    { id: '3', code: 'LT', name: 'Litro', symbol: 'L', base: 'Sí' },
  ],
};

export const productsPriceListsListConfig = {
  title: 'Listas de precios',
  breadcrumb: 'Productos',
  entityLabel: 'lista de precios',
  columns: [
    { key: 'code', label: 'Código' },
    { key: 'name', label: 'Nombre' },
    { key: 'currency', label: 'Moneda' },
    { key: 'status', label: 'Estado', render: (row) => statusActive(row.status) },
  ],
  rows: [
    { id: '1', code: 'LP-RETAIL', name: 'Precio público', currency: 'BOB', status: 'Activo' },
    { id: '2', code: 'LP-WHOLE', name: 'Mayorista', currency: 'BOB', status: 'Activo' },
  ],
};

export const inventoryStockListConfig = {
  title: 'Stock',
  breadcrumb: 'Inventario',
  entityLabel: 'registro de stock',
  columns: [
    { key: 'product', label: 'Producto' },
    { key: 'warehouse', label: 'Almacén' },
    { key: 'quantity', label: 'Cantidad' },
    { key: 'minStock', label: 'Mínimo' },
  ],
  rows: [
    { id: '1', product: 'Arroz premium 1kg', warehouse: 'Almacén central', quantity: 240, minStock: 50 },
    { id: '2', product: 'Aceite vegetal 900ml', warehouse: 'Almacén central', quantity: 85, minStock: 30 },
    { id: '3', product: 'Detergente líquido', warehouse: 'Bodega Norte', quantity: 12, minStock: 20 },
    { id: '4', product: 'Agua mineral 2L', warehouse: 'Bodega Norte', quantity: 320, minStock: 100 },
  ],
};

export const inventoryMovementsListConfig = {
  title: 'Movimientos',
  breadcrumb: 'Inventario',
  entityLabel: 'movimiento',
  columns: [
    { key: 'date', label: 'Fecha' },
    { key: 'type', label: 'Tipo' },
    { key: 'product', label: 'Producto' },
    { key: 'quantity', label: 'Cantidad' },
    { key: 'warehouse', label: 'Almacén' },
  ],
  rows: [
    { id: '1', date: '2026-06-20', type: 'Entrada', product: 'Arroz premium 1kg', quantity: 100, warehouse: 'Central' },
    { id: '2', date: '2026-06-21', type: 'Salida', product: 'Aceite vegetal 900ml', quantity: -15, warehouse: 'Central' },
    { id: '3', date: '2026-06-22', type: 'Traspaso', product: 'Agua mineral 2L', quantity: 50, warehouse: 'Norte' },
  ],
};

export const inventoryBatchesListConfig = {
  title: 'Lotes',
  breadcrumb: 'Inventario',
  entityLabel: 'lote',
  columns: [
    { key: 'batchCode', label: 'Código lote' },
    { key: 'product', label: 'Producto' },
    { key: 'expiry', label: 'Vencimiento' },
    { key: 'quantity', label: 'Cantidad' },
  ],
  rows: [
    { id: '1', batchCode: 'LOT-2026-001', product: 'Leche UHT 1L', expiry: '2026-09-15', quantity: 48 },
    { id: '2', batchCode: 'LOT-2026-002', product: 'Yogurt natural', expiry: '2026-07-01', quantity: 24 },
  ],
};

export const inventoryAdjustmentsListConfig = {
  title: 'Ajustes',
  breadcrumb: 'Inventario',
  entityLabel: 'ajuste',
  columns: [
    { key: 'date', label: 'Fecha' },
    { key: 'product', label: 'Producto' },
    { key: 'reason', label: 'Motivo' },
    { key: 'delta', label: 'Ajuste' },
  ],
  rows: [
    { id: '1', date: '2026-06-18', product: 'Detergente líquido', reason: 'Merma', delta: -3 },
    { id: '2', date: '2026-06-19', product: 'Arroz premium 1kg', reason: 'Conteo físico', delta: +2 },
  ],
};

export const purchasesSuppliersListConfig = {
  title: 'Proveedores',
  breadcrumb: 'Compras',
  entityLabel: 'proveedor',
  columns: [
    { key: 'name', label: 'Nombre' },
    { key: 'taxId', label: 'NIT' },
    { key: 'contact', label: 'Contacto' },
    { key: 'status', label: 'Estado', render: (row) => statusActive(row.status) },
  ],
  rows: [
    { id: '1', name: 'Distribuidora Nacional', taxId: '1122334001', contact: 'Juan Pérez', status: 'Activo' },
    { id: '2', name: 'Alimentos del Valle', taxId: '5566778002', contact: 'María López', status: 'Activo' },
  ],
};

export const purchasesOrdersListConfig = {
  title: 'Órdenes de compra',
  breadcrumb: 'Compras',
  entityLabel: 'orden de compra',
  columns: [
    { key: 'number', label: 'Número' },
    { key: 'supplier', label: 'Proveedor' },
    { key: 'date', label: 'Fecha' },
    { key: 'total', label: 'Total' },
    { key: 'status', label: 'Estado' },
  ],
  rows: [
    { id: '1', number: 'OC-2026-001', supplier: 'Distribuidora Nacional', date: '2026-06-15', total: 'Bs. 12,450', status: 'Confirmada' },
    { id: '2', number: 'OC-2026-002', supplier: 'Alimentos del Valle', date: '2026-06-20', total: 'Bs. 8,200', status: 'Borrador' },
  ],
};

export const treasuryCashRegistersListConfig = {
  title: 'Cajas',
  breadcrumb: 'Tesorería',
  entityLabel: 'caja',
  columns: [
    { key: 'name', label: 'Nombre' },
    { key: 'branch', label: 'Sucursal' },
    { key: 'code', label: 'Código' },
    { key: 'status', label: 'Estado', render: (row) => statusActive(row.status) },
  ],
  rows: [
    { id: '1', name: 'Caja 1 — Matriz', branch: 'Casa matriz', code: 'CR-001', status: 'Activo' },
    { id: '2', name: 'Caja POS Norte', branch: 'Sucursal Norte', code: 'CR-002', status: 'Activo' },
  ],
};

export const treasurySessionsListConfig = {
  title: 'Sesiones de caja',
  breadcrumb: 'Tesorería',
  entityLabel: 'sesión',
  columns: [
    { key: 'cashRegister', label: 'Caja' },
    { key: 'openedAt', label: 'Apertura' },
    { key: 'openedBy', label: 'Usuario' },
    { key: 'status', label: 'Estado' },
  ],
  rows: [
    { id: '1', cashRegister: 'Caja 1 — Matriz', openedAt: '2026-06-24 08:00', openedBy: 'Cajero POS', status: 'Abierta' },
    { id: '2', cashRegister: 'Caja POS Norte', openedAt: '2026-06-23 09:15', openedBy: 'Cajero POS', status: 'Cerrada' },
  ],
};

export const treasuryMovementsListConfig = {
  title: 'Movimientos de caja',
  breadcrumb: 'Tesorería',
  entityLabel: 'movimiento',
  columns: [
    { key: 'date', label: 'Fecha' },
    { key: 'type', label: 'Tipo' },
    { key: 'amount', label: 'Monto' },
    { key: 'session', label: 'Sesión' },
  ],
  rows: [
    { id: '1', date: '2026-06-24 10:30', type: 'Venta efectivo', amount: 'Bs. 156.00', session: 'Sesión #101' },
    { id: '2', date: '2026-06-24 11:00', type: 'Ingreso manual', amount: 'Bs. 500.00', session: 'Sesión #101' },
    { id: '3', date: '2026-06-24 12:15', type: 'Egreso gasto', amount: '-Bs. 80.00', session: 'Sesión #101' },
  ],
};

export const salesPosListConfig = {
  title: 'Punto de venta (POS)',
  breadcrumb: 'Ventas',
  entityLabel: 'terminal POS',
  columns: [
    { key: 'name', label: 'Terminal' },
    { key: 'branch', label: 'Sucursal' },
    { key: 'cashRegister', label: 'Caja' },
    { key: 'status', label: 'Estado', render: (row) => statusActive(row.status) },
  ],
  rows: [
    { id: '1', name: 'POS Matriz — 01', branch: 'Casa matriz', cashRegister: 'Caja 1', status: 'Activo' },
    { id: '2', name: 'POS Norte — 01', branch: 'Sucursal Norte', cashRegister: 'Caja POS Norte', status: 'Activo' },
  ],
};

export const salesCustomersListConfig = {
  title: 'Clientes',
  breadcrumb: 'Ventas',
  entityLabel: 'cliente',
  columns: [
    { key: 'name', label: 'Nombre' },
    { key: 'document', label: 'Documento' },
    { key: 'phone', label: 'Teléfono' },
    { key: 'status', label: 'Estado', render: (row) => statusActive(row.status) },
  ],
  rows: [
    { id: '1', name: 'Consumidor final', document: '0000000', phone: '—', status: 'Activo' },
    { id: '2', name: 'Restaurante El Buen Sabor', document: '9876543', phone: '7000-1234', status: 'Activo' },
    { id: '3', name: 'María Fernández', document: '4567890', phone: '7111-5678', status: 'Activo' },
  ],
};

export const salesHistoryListConfig = {
  title: 'Historial de ventas',
  breadcrumb: 'Ventas',
  entityLabel: 'venta',
  columns: [
    { key: 'number', label: 'Nº venta' },
    { key: 'date', label: 'Fecha' },
    { key: 'customer', label: 'Cliente' },
    { key: 'total', label: 'Total' },
    { key: 'status', label: 'Estado' },
  ],
  rows: [
    { id: '1', number: 'VTA-2026-0142', date: '2026-06-24 10:32', customer: 'Consumidor final', total: 'Bs. 89.50', status: 'Pagada' },
    { id: '2', number: 'VTA-2026-0141', date: '2026-06-24 09:55', customer: 'María Fernández', total: 'Bs. 234.00', status: 'Pagada' },
    { id: '3', number: 'VTA-2026-0140', date: '2026-06-23 18:20', customer: 'Restaurante El Buen Sabor', total: 'Bs. 1,250.00', status: 'Pagada' },
  ],
};

export const landingPagesListConfig = {
  title: 'Páginas públicas',
  breadcrumb: 'Landing',
  entityLabel: 'página',
  columns: [
    { key: 'slug', label: 'Slug' },
    { key: 'title', label: 'Título' },
    { key: 'published', label: 'Publicada' },
    { key: 'updatedAt', label: 'Actualización' },
  ],
  rows: [
    { id: '1', slug: 'home', title: 'Inicio Summarket', published: 'Sí', updatedAt: '2026-06-01' },
    { id: '2', slug: 'catalogo', title: 'Catálogo público', published: 'No', updatedAt: '2026-05-15' },
  ],
};
