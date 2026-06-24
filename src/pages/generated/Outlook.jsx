import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Outlook.html?raw';
import meta from '../content/Outlook.meta.json';

export default function Outlook() {
  return <HtmlPage content={content} meta={meta} />;
}
