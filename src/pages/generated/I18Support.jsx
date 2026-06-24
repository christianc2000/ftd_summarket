import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/I18Support.html?raw';
import meta from '../content/I18Support.meta.json';

export default function I18Support() {
  return <HtmlPage content={content} meta={meta} />;
}
