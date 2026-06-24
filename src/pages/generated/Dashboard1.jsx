import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Dashboard1.html?raw';
import meta from '../content/Dashboard1.meta.json';

export default function Dashboard1() {
  return <HtmlPage content={content} meta={meta} />;
}
