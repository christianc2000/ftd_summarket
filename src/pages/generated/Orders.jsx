import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Orders.html?raw';
import meta from '../content/Orders.meta.json';

export default function Orders() {
  return <HtmlPage content={content} meta={meta} />;
}
