import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/FormWizard.html?raw';
import meta from '../content/FormWizard.meta.json';

export default function FormWizard() {
  return <HtmlPage content={content} meta={meta} />;
}
