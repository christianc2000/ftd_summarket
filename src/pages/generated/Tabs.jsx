import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Tabs.html?raw';
import meta from '../content/Tabs.meta.json';

export default function Tabs() {
  return <HtmlPage content={content} meta={meta} />;
}
