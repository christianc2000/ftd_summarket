import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/SocialFeed.html?raw';
import meta from '../content/SocialFeed.meta.json';

export default function SocialFeed() {
  return <HtmlPage content={content} meta={meta} />;
}
