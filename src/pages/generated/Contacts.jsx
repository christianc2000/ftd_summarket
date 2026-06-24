import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Contacts.html?raw';
import meta from '../content/Contacts.meta.json';

export default function Contacts() {
  return <HtmlPage content={content} meta={meta} />;
}
