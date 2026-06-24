import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ProductEdit.html?raw';
import meta from '../content/ProductEdit.meta.json';

export default function ProductEdit() {
  return <HtmlPage content={content} meta={meta} />;
}
