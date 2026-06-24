import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/BadgesLabels.html?raw';
import meta from '../content/BadgesLabels.meta.json';

export default function BadgesLabels() {
  return <HtmlPage content={content} meta={meta} />;
}
