import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Metrics.html?raw';
import meta from '../content/Metrics.meta.json';

export default function Metrics() {
  return <HtmlPage content={content} meta={meta} />;
}
