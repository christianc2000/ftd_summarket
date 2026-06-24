import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/PinBoard.html?raw';
import meta from '../content/PinBoard.meta.json';

export default function PinBoard() {
  return <HtmlPage content={content} meta={meta} />;
}
