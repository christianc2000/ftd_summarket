import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Diff.html?raw';
import meta from '../content/Diff.meta.json';

export default function Diff() {
  return <HtmlPage content={content} meta={meta} />;
}
