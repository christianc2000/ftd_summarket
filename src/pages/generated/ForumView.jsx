import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ForumView.html?raw';
import meta from '../content/ForumView.meta.json';

export default function ForumView() {
  return <HtmlPage content={content} meta={meta} />;
}
