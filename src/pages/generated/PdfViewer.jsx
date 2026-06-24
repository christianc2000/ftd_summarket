import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/PdfViewer.html?raw';
import meta from '../content/PdfViewer.meta.json';

export default function PdfViewer() {
  return <HtmlPage content={content} meta={meta} />;
}
