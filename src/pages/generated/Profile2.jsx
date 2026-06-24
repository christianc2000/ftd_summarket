import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Profile2.html?raw';
import meta from '../content/Profile2.meta.json';

export default function Profile2() {
  return <HtmlPage content={content} meta={meta} />;
}
