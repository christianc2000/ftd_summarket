import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/BasicGallery.html?raw';
import meta from '../content/BasicGallery.meta.json';

export default function BasicGallery() {
  return <HtmlPage content={content} meta={meta} />;
}
