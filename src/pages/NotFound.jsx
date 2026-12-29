import Button from '../components/Button.jsx';
import { NOT_FOUND } from '../data/meta.js';
import usePageMeta from '../lib/usePageMeta.js';

export default function NotFound() {
  usePageMeta(NOT_FOUND);
  return (
    <main id="main" className="section-y">
      <div className="shell">
        <h1>We could not find that page.</h1>
        <p className="mt-4 text-[17px] text-mute md:text-[18px]">Pick a page from the menu, or start from the home page.</p>
        <Button to="/" className="mt-8">Go to the home page</Button>
      </div>
    </main>
  );
}
