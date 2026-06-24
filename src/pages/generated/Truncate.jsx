import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Truncate.html?raw';
import meta from '../content/Truncate.meta.json';

export default function Truncate() {
  return <HtmlPage content={content} meta={meta} />;
}
