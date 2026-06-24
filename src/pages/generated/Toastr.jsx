import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Toastr.html?raw';
import meta from '../content/Toastr.meta.json';

export default function Toastr() {
  return <HtmlPage content={content} meta={meta} />;
}
