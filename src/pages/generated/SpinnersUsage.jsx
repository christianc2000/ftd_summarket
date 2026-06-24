import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/SpinnersUsage.html?raw';
import meta from '../content/SpinnersUsage.meta.json';

export default function SpinnersUsage() {
  return <HtmlPage content={content} meta={meta} />;
}
