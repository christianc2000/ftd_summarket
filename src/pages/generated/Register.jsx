import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Register.html?raw';
import meta from '../content/Register.meta.json';

export default function Register() {
  return <HtmlPage content={content} meta={meta} />;
}
