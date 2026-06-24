import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Error500.html?raw';
import meta from '../content/Error500.meta.json';

export default function Error500() {
  return <HtmlPage content={content} meta={meta} />;
}
