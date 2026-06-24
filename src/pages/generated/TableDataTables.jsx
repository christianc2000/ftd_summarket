import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/TableDataTables.html?raw';
import meta from '../content/TableDataTables.meta.json';

export default function TableDataTables() {
  return <HtmlPage content={content} meta={meta} />;
}
