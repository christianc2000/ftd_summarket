import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/MailDetail.html?raw';
import meta from '../content/MailDetail.meta.json';

export default function MailDetail() {
  return <HtmlPage content={content} meta={meta} />;
}
