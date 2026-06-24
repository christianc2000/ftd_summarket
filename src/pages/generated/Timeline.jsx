import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Timeline.html?raw';
import meta from '../content/Timeline.meta.json';

export default function Timeline() {
  return <HtmlPage content={content} meta={meta} />;
}
