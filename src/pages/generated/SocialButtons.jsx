import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/SocialButtons.html?raw';
import meta from '../content/SocialButtons.meta.json';

export default function SocialButtons() {
  return <HtmlPage content={content} meta={meta} />;
}
