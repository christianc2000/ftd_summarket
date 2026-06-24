import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/TableBasic.html?raw';
import meta from '../content/TableBasic.meta.json';

export default function TableBasic() {
  return <HtmlPage content={content} meta={meta} />;
}
