import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ProductList.html?raw';
import meta from '../content/ProductList.meta.json';

export default function ProductList() {
  return <HtmlPage content={content} meta={meta} />;
}
