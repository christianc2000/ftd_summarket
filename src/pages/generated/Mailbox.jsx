import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Mailbox.html?raw';
import meta from '../content/Mailbox.meta.json';

export default function Mailbox() {
  return <HtmlPage content={content} meta={meta} />;
}
