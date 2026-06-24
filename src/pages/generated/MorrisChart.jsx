import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/MorrisChart.html?raw';
import meta from '../content/MorrisChart.meta.json';

export default function MorrisChart() {
  return <HtmlPage content={content} meta={meta} />;
}
