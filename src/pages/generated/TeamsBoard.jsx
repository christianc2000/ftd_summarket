import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/TeamsBoard.html?raw';
import meta from '../content/TeamsBoard.meta.json';

export default function TeamsBoard() {
  return <HtmlPage content={content} meta={meta} />;
}
