import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Typography.html?raw';
import meta from '../content/Typography.meta.json';

export default function Typography() {
  return <HtmlPage content={content} meta={meta} />;
}
