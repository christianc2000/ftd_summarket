import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Video.html?raw';
import meta from '../content/Video.meta.json';

export default function Video() {
  return <HtmlPage content={content} meta={meta} />;
}
