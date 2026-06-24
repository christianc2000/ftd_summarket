import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Calendar.html?raw';
import meta from '../content/Calendar.meta.json';

export default function Calendar() {
  return <HtmlPage content={content} meta={meta} />;
}
