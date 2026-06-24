import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Buttons.html?raw';
import meta from '../content/Buttons.meta.json';

export default function Buttons() {
  return <HtmlPage content={content} meta={meta} />;
}
