import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Clients.html?raw';
import meta from '../content/Clients.meta.json';

export default function Clients() {
  return <HtmlPage content={content} meta={meta} />;
}
