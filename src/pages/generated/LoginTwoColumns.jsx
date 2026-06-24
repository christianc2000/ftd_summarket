import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/LoginTwoColumns.html?raw';
import meta from '../content/LoginTwoColumns.meta.json';

export default function LoginTwoColumns() {
  return <HtmlPage content={content} meta={meta} />;
}
