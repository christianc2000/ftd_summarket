import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Layouts.html?raw';
import meta from '../content/Layouts.meta.json';

export default function Layouts() {
  return <HtmlPage content={content} meta={meta} />;
}
