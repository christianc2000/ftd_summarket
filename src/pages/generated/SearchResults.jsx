import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/SearchResults.html?raw';
import meta from '../content/SearchResults.meta.json';

export default function SearchResults() {
  return <HtmlPage content={content} meta={meta} />;
}
