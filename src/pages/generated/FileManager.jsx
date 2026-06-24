import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/FileManager.html?raw';
import meta from '../content/FileManager.meta.json';

export default function FileManager() {
  return <HtmlPage content={content} meta={meta} />;
}
