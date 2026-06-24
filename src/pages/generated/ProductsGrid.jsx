import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ProductsGrid.html?raw';
import meta from '../content/ProductsGrid.meta.json';

export default function ProductsGrid() {
  return <HtmlPage content={content} meta={meta} />;
}
