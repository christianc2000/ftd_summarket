import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/FormBasic.html?raw';
import meta from '../content/FormBasic.meta.json';

export default function FormBasic() {
  return <HtmlPage content={content} meta={meta} />;
}
