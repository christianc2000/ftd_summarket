import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/GoogleMaps.html?raw';
import meta from '../content/GoogleMaps.meta.json';

export default function GoogleMaps() {
  return <HtmlPage content={content} meta={meta} />;
}
