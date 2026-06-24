import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ForgotPassword.html?raw';
import meta from '../content/ForgotPassword.meta.json';

export default function ForgotPassword() {
  return <HtmlPage content={content} meta={meta} />;
}
