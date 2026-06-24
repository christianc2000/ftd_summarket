import DashboardPage from '../pages/dashboard/DashboardPage';
import { createCrudListPage } from '../pages/common/createCrudListPage';
import {
  branchesListConfig,
  companiesListConfig,
  inventoryAdjustmentsListConfig,
  inventoryBatchesListConfig,
  inventoryMovementsListConfig,
  inventoryStockListConfig,
  landingPagesListConfig,
  modulesListConfig,
  permissionsListConfig,
  productsCatalogListConfig,
  productsCategoriesListConfig,
  productsPriceListsListConfig,
  productsUnitsListConfig,
  purchasesOrdersListConfig,
  purchasesSuppliersListConfig,
  rolesListConfig,
  salesCustomersListConfig,
  salesHistoryListConfig,
  salesPosListConfig,
  treasuryCashRegistersListConfig,
  treasuryMovementsListConfig,
  treasurySessionsListConfig,
  usersListConfig,
  warehousesListConfig,
} from '../data/mockListPages';

export const summarketAppRoutes = [
  { path: 'dashboard', title: 'Dashboard', Component: DashboardPage },
  { path: 'core/companies', title: 'Empresas', Component: createCrudListPage(companiesListConfig) },
  { path: 'core/branches', title: 'Sucursales', Component: createCrudListPage(branchesListConfig) },
  { path: 'core/warehouses', title: 'Almacenes', Component: createCrudListPage(warehousesListConfig) },
  { path: 'auth/users', title: 'Usuarios', Component: createCrudListPage(usersListConfig) },
  { path: 'auth/roles', title: 'Roles', Component: createCrudListPage(rolesListConfig) },
  { path: 'auth/modules', title: 'Módulos', Component: createCrudListPage(modulesListConfig) },
  { path: 'auth/permissions', title: 'Permisos', Component: createCrudListPage(permissionsListConfig) },
  { path: 'products/catalog', title: 'Catálogo', Component: createCrudListPage(productsCatalogListConfig) },
  {
    path: 'products/categories',
    title: 'Categorías',
    Component: createCrudListPage(productsCategoriesListConfig),
  },
  { path: 'products/units', title: 'Unidades de medida', Component: createCrudListPage(productsUnitsListConfig) },
  {
    path: 'products/price-lists',
    title: 'Listas de precios',
    Component: createCrudListPage(productsPriceListsListConfig),
  },
  { path: 'inventory/stock', title: 'Stock', Component: createCrudListPage(inventoryStockListConfig) },
  {
    path: 'inventory/movements',
    title: 'Movimientos',
    Component: createCrudListPage(inventoryMovementsListConfig),
  },
  { path: 'inventory/batches', title: 'Lotes', Component: createCrudListPage(inventoryBatchesListConfig) },
  {
    path: 'inventory/adjustments',
    title: 'Ajustes',
    Component: createCrudListPage(inventoryAdjustmentsListConfig),
  },
  {
    path: 'purchases/suppliers',
    title: 'Proveedores',
    Component: createCrudListPage(purchasesSuppliersListConfig),
  },
  {
    path: 'purchases/orders',
    title: 'Órdenes de compra',
    Component: createCrudListPage(purchasesOrdersListConfig),
  },
  {
    path: 'treasury/cash-registers',
    title: 'Cajas',
    Component: createCrudListPage(treasuryCashRegistersListConfig),
  },
  {
    path: 'treasury/sessions',
    title: 'Sesiones de caja',
    Component: createCrudListPage(treasurySessionsListConfig),
  },
  {
    path: 'treasury/movements',
    title: 'Movimientos de caja',
    Component: createCrudListPage(treasuryMovementsListConfig),
  },
  { path: 'sales/pos', title: 'Punto de venta', Component: createCrudListPage(salesPosListConfig) },
  { path: 'sales/customers', title: 'Clientes', Component: createCrudListPage(salesCustomersListConfig) },
  {
    path: 'sales/history',
    title: 'Historial de ventas',
    Component: createCrudListPage(salesHistoryListConfig),
  },
  { path: 'landing/pages', title: 'Páginas públicas', Component: createCrudListPage(landingPagesListConfig) },
];

export const summarketDefaultPath = 'dashboard';
