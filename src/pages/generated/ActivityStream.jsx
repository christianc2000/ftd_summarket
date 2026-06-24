import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ActivityStream.html?raw';
import meta from '../content/ActivityStream.meta.json';

export default function ActivityStream() {
  return <HtmlPage content={content} meta={meta} />;
}
