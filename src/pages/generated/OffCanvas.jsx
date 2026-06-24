import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/OffCanvas.html?raw';
import meta from '../content/OffCanvas.meta.json';

export default function OffCanvas() {
  return <HtmlPage content={content} meta={meta} />;
}
