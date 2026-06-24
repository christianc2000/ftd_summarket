import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/SparklineChart.html?raw';
import meta from '../content/SparklineChart.meta.json';

export default function SparklineChart() {
  return <HtmlPage content={content} meta={meta} />;
}
