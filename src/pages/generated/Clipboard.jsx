import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Clipboard.html?raw';
import meta from '../content/Clipboard.meta.json';

export default function Clipboard() {
  return <HtmlPage content={content} meta={meta} />;
}
