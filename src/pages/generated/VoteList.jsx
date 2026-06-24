import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/VoteList.html?raw';
import meta from '../content/VoteList.meta.json';

export default function VoteList() {
  return <HtmlPage content={content} meta={meta} />;
}
