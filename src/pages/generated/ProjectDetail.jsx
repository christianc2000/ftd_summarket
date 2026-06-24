import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/ProjectDetail.html?raw';
import meta from '../content/ProjectDetail.meta.json';

export default function ProjectDetail() {
  return <HtmlPage content={content} meta={meta} />;
}
