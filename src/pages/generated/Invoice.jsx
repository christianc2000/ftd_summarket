import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Invoice.html?raw';
import meta from '../content/Invoice.meta.json';

export default function Invoice() {
  return <HtmlPage content={content} meta={meta} />;
}
