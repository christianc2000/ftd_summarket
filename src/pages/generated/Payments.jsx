import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Payments.html?raw';
import meta from '../content/Payments.meta.json';

export default function Payments() {
  return <HtmlPage content={content} meta={meta} />;
}
