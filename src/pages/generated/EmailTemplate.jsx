import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/EmailTemplate.html?raw';
import meta from '../content/EmailTemplate.meta.json';

export default function EmailTemplate() {
  return <HtmlPage content={content} meta={meta} />;
}
