import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ResizeablePanels.html?raw';
import meta from '../content/ResizeablePanels.meta.json';

export default function ResizeablePanels() {
  return <HtmlPage content={content} meta={meta} />;
}
