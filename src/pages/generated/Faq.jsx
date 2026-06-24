import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Faq.html?raw';
import meta from '../content/Faq.meta.json';

export default function Faq() {
  return <HtmlPage content={content} meta={meta} />;
}
