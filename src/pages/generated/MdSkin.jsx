import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/MdSkin.html?raw';
import meta from '../content/MdSkin.meta.json';

export default function MdSkin() {
  return <HtmlPage content={content} meta={meta} />;
}
