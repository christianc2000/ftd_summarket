import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Article.html?raw';
import meta from '../content/Article.meta.json';

export default function Article() {
  return <HtmlPage content={content} meta={meta} />;
}
