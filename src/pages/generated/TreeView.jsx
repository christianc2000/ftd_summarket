import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/TreeView.html?raw';
import meta from '../content/TreeView.meta.json';

export default function TreeView() {
  return <HtmlPage content={content} meta={meta} />;
}
