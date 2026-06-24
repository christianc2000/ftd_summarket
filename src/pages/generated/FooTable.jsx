import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/FooTable.html?raw';
import meta from '../content/FooTable.meta.json';

export default function FooTable() {
  return <HtmlPage content={content} meta={meta} />;
}
