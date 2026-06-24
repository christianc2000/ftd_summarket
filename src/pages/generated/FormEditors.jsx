import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/FormEditors.html?raw';
import meta from '../content/FormEditors.meta.json';

export default function FormEditors() {
  return <HtmlPage content={content} meta={meta} />;
}
