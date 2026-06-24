import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Projects.html?raw';
import meta from '../content/Projects.meta.json';

export default function Projects() {
  return <HtmlPage content={content} meta={meta} />;
}
