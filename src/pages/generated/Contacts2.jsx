import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Contacts2.html?raw';
import meta from '../content/Contacts2.meta.json';

export default function Contacts2() {
  return <HtmlPage content={content} meta={meta} />;
}
