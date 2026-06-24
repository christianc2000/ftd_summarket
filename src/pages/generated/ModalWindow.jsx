import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ModalWindow.html?raw';
import meta from '../content/ModalWindow.meta.json';

export default function ModalWindow() {
  return <HtmlPage content={content} meta={meta} />;
}
