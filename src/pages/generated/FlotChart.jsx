import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/FlotChart.html?raw';
import meta from '../content/FlotChart.meta.json';

export default function FlotChart() {
  return <HtmlPage content={content} meta={meta} />;
}
