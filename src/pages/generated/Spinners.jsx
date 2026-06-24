import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Spinners.html?raw';
import meta from '../content/Spinners.meta.json';

export default function Spinners() {
  return <HtmlPage content={content} meta={meta} />;
}
