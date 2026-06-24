import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Landing.html?raw';
import meta from '../content/Landing.meta.json';

export default function Landing() {
  return <HtmlPage content={content} meta={meta} />;
}
