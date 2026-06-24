import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Profile.html?raw';
import meta from '../content/Profile.meta.json';

export default function Profile() {
  return <HtmlPage content={content} meta={meta} />;
}
