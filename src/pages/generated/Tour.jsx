import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Tour.html?raw';
import meta from '../content/Tour.meta.json';

export default function Tour() {
  return <HtmlPage content={content} meta={meta} />;
}
