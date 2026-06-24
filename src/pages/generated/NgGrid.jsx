import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/NgGrid.html?raw';
import meta from '../content/NgGrid.meta.json';

export default function NgGrid() {
  return <HtmlPage content={content} meta={meta} />;
}
