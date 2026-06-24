import CrudListPage from '../../components/CrudListPage';

export function createCrudListPage(config) {
  return function StaticCrudListPage() {
    return <CrudListPage {...config} />;
  };
}
