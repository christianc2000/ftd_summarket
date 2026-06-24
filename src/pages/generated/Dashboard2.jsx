import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Dashboard2.html?raw';
import meta from '../content/Dashboard2.meta.json';

export default function Dashboard2() {
  return <HtmlPage content={content} meta={meta} />;
}
