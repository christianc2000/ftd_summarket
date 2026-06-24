import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/AgileBoard.html?raw';
import meta from '../content/AgileBoard.meta.json';

export default function AgileBoard() {
  return <HtmlPage content={content} meta={meta} />;
}
