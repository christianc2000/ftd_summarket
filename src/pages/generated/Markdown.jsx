import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Markdown.html?raw';
import meta from '../content/Markdown.meta.json';

export default function Markdown() {
  return <HtmlPage content={content} meta={meta} />;
}
