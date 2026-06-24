import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/TextSpinners.html?raw';
import meta from '../content/TextSpinners.meta.json';

export default function TextSpinners() {
  return <HtmlPage content={content} meta={meta} />;
}
