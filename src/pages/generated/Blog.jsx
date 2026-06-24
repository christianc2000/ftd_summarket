import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Blog.html?raw';
import meta from '../content/Blog.meta.json';

export default function Blog() {
  return <HtmlPage content={content} meta={meta} />;
}
