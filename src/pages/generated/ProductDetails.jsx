import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ProductDetails.html?raw';
import meta from '../content/ProductDetails.meta.json';

export default function ProductDetails() {
  return <HtmlPage content={content} meta={meta} />;
}
