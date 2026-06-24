import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ChatView.html?raw';
import meta from '../content/ChatView.meta.json';

export default function ChatView() {
  return <HtmlPage content={content} meta={meta} />;
}
