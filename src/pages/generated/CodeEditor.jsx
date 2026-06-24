import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/CodeEditor.html?raw';
import meta from '../content/CodeEditor.meta.json';

export default function CodeEditor() {
  return <HtmlPage content={content} meta={meta} />;
}
