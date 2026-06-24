import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/InvoicePrint.html?raw';
import meta from '../content/InvoicePrint.meta.json';

export default function InvoicePrint() {
  return <HtmlPage content={content} meta={meta} />;
}
