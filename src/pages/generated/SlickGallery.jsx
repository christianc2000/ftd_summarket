import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/SlickGallery.html?raw';
import meta from '../content/SlickGallery.meta.json';

export default function SlickGallery() {
  return <HtmlPage content={content} meta={meta} />;
}
