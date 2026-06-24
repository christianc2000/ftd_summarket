import HtmlPage from '../../components/common/HtmlPage';
import content from '../content/Carousel.html?raw';
import meta from '../content/Carousel.meta.json';

export default function Carousel() {
  return <HtmlPage content={content} meta={meta} />;
}
