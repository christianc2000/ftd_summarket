import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Autocomplete.html?raw';
import meta from '../content/Autocomplete.meta.json';

export default function Autocomplete() {
  return <HtmlPage content={content} meta={meta} />;
}
