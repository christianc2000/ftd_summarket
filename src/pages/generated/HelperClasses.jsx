import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/HelperClasses.html?raw';
import meta from '../content/HelperClasses.meta.json';

export default function HelperClasses() {
  return <HtmlPage content={content} meta={meta} />;
}
