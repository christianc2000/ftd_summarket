import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/FullHeight.html?raw';
import meta from '../content/FullHeight.meta.json';

export default function FullHeight() {
  return <HtmlPage content={content} meta={meta} />;
}
