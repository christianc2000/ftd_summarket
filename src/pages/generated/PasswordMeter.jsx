import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/PasswordMeter.html?raw';
import meta from '../content/PasswordMeter.meta.json';

export default function PasswordMeter() {
  return <HtmlPage content={content} meta={meta} />;
}
