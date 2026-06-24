import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Notifications.html?raw';
import meta from '../content/Notifications.meta.json';

export default function Notifications() {
  return <HtmlPage content={content} meta={meta} />;
}
