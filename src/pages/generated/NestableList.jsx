import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/NestableList.html?raw';
import meta from '../content/NestableList.meta.json';

export default function NestableList() {
  return <HtmlPage content={content} meta={meta} />;
}
