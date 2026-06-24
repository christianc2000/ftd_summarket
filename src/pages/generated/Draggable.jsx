import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Draggable.html?raw';
import meta from '../content/Draggable.meta.json';

export default function Draggable() {
  return <HtmlPage content={content} meta={meta} />;
}
