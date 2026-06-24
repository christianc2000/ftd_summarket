import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/FormAdvanced.html?raw';
import meta from '../content/FormAdvanced.meta.json';

export default function FormAdvanced() {
  return <HtmlPage content={content} meta={meta} />;
}
