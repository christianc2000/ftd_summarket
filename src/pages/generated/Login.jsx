import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Login.html?raw';
import meta from '../content/Login.meta.json';

export default function Login() {
  return <HtmlPage content={content} meta={meta} />;
}
