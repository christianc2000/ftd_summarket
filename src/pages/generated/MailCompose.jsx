import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/MailCompose.html?raw';
import meta from '../content/MailCompose.meta.json';

export default function MailCompose() {
  return <HtmlPage content={content} meta={meta} />;
}
