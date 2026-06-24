import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Timeline2.html?raw';
import meta from '../content/Timeline2.meta.json';

export default function Timeline2() {
  return <HtmlPage content={content} meta={meta} />;
}
