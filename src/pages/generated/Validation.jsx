import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Validation.html?raw';
import meta from '../content/Validation.meta.json';

export default function Validation() {
  return <HtmlPage content={content} meta={meta} />;
}
