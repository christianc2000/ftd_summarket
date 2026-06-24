import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/SweetAlert.html?raw';
import meta from '../content/SweetAlert.meta.json';

export default function SweetAlert() {
  return <HtmlPage content={content} meta={meta} />;
}
