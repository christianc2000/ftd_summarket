import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Datamaps.html?raw';
import meta from '../content/Datamaps.meta.json';

export default function Datamaps() {
  return <HtmlPage content={content} meta={meta} />;
}
