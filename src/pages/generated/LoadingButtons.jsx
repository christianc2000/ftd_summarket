import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/LoadingButtons.html?raw';
import meta from '../content/LoadingButtons.meta.json';

export default function LoadingButtons() {
  return <HtmlPage content={content} meta={meta} />;
}
