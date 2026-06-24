import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Widgets.html?raw';
import meta from '../content/Widgets.meta.json';

export default function Widgets() {
  return <HtmlPage content={content} meta={meta} />;
}
