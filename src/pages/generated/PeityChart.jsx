import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/PeityChart.html?raw';
import meta from '../content/PeityChart.meta.json';

export default function PeityChart() {
  return <HtmlPage content={content} meta={meta} />;
}
