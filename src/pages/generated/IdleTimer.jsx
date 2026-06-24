import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/IdleTimer.html?raw';
import meta from '../content/IdleTimer.meta.json';

export default function IdleTimer() {
  return <HtmlPage content={content} meta={meta} />;
}
