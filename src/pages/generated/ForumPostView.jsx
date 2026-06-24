import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ForumPostView.html?raw';
import meta from '../content/ForumPostView.meta.json';

export default function ForumPostView() {
  return <HtmlPage content={content} meta={meta} />;
}
