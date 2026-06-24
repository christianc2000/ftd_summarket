import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/C3Charts.html?raw';
import meta from '../content/C3Charts.meta.json';

export default function C3Charts() {
  return <HtmlPage content={content} meta={meta} />;
}
