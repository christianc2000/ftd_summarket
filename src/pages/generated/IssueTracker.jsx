import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/IssueTracker.html?raw';
import meta from '../content/IssueTracker.meta.json';

export default function IssueTracker() {
  return <HtmlPage content={content} meta={meta} />;
}
