import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Error404.html?raw';
import meta from '../content/Error404.meta.json';

export default function Error404() {
  return <HtmlPage content={content} meta={meta} />;
}
