import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/TabsPanels.html?raw';
import meta from '../content/TabsPanels.meta.json';

export default function TabsPanels() {
  return <HtmlPage content={content} meta={meta} />;
}
