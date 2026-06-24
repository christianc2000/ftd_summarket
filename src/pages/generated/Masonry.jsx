import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Masonry.html?raw';
import meta from '../content/Masonry.meta.json';

export default function Masonry() {
  return <HtmlPage content={content} meta={meta} />;
}
