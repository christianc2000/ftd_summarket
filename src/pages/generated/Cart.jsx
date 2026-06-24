import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Cart.html?raw';
import meta from '../content/Cart.meta.json';

export default function Cart() {
  return <HtmlPage content={content} meta={meta} />;
}
