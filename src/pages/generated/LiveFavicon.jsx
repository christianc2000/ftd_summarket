import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/LiveFavicon.html?raw';
import meta from '../content/LiveFavicon.meta.json';

export default function LiveFavicon() {
  return <HtmlPage content={content} meta={meta} />;
}
