import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Chartist.html?raw';
import meta from '../content/Chartist.meta.json';

export default function Chartist() {
  return <HtmlPage content={content} meta={meta} />;
}
