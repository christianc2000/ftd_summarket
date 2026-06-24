import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Lockscreen.html?raw';
import meta from '../content/Lockscreen.meta.json';

export default function Lockscreen() {
  return <HtmlPage content={content} meta={meta} />;
}
