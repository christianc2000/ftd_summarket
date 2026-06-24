import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ChartJs.html?raw';
import meta from '../content/ChartJs.meta.json';

export default function ChartJs() {
  return <HtmlPage content={content} meta={meta} />;
}
