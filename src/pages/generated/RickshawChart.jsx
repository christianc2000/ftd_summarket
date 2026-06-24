import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/RickshawChart.html?raw';
import meta from '../content/RickshawChart.meta.json';

export default function RickshawChart() {
  return <HtmlPage content={content} meta={meta} />;
}
