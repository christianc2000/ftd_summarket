import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/EmptyPage.html?raw';
import meta from '../content/EmptyPage.meta.json';

export default function EmptyPage() {
  return <HtmlPage content={content} meta={meta} />;
}
