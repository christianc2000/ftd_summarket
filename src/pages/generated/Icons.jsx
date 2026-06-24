import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Icons.html?raw';
import meta from '../content/Icons.meta.json';

export default function Icons() {
  return <HtmlPage content={content} meta={meta} />;
}
