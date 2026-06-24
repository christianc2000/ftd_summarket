import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/FormFileUpload.html?raw';
import meta from '../content/FormFileUpload.meta.json';

export default function FormFileUpload() {
  return <HtmlPage content={content} meta={meta} />;
}
