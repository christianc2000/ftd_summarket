import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/GridOptions.html?raw';
import meta from '../content/GridOptions.meta.json';

export default function GridOptions() {
  return <HtmlPage content={content} meta={meta} />;
}
