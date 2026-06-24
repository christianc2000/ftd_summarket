import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Notify.html?raw';
import meta from '../content/Notify.meta.json';

export default function Notify() {
  return <HtmlPage content={content} meta={meta} />;
}
