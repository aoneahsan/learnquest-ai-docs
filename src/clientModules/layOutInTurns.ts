// A long page arrives with only its first screens laid out (`custom.css`, "Far blocks"). Once the page is running, the
// rest is laid out a block at a time while the phone is idle, so every block has its real height soon after.
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

const WAITING = '[data-far]:not([data-laid-out])';

const idle = (work: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(work) : setTimeout(work, 50);

/** Lays out everything at once: for a jump to a section, which needs the true heights above it. */
const layOutNow = () => document.documentElement.setAttribute('data-laid-out', '');

function next(): void {
  if (document.documentElement.hasAttribute('data-laid-out')) return;
  const block = document.querySelector<HTMLElement>(WAITING);
  if (!block) return;
  block.setAttribute('data-laid-out', '');
  // Reading the height makes the browser lay this one block out now, inside this turn.
  void block.offsetHeight;
  idle(next);
}

if (ExecutionEnvironment.canUseDOM) {
  const onPress = ({ target }: MouseEvent) => {
    if (target instanceof Element && target.closest('a[href*="#"]')) layOutNow();
  };
  addEventListener('click', onPress, true);
  addEventListener('hashchange', layOutNow);
  if (location.hash) layOutNow();
  else if (document.readyState === 'complete') idle(next);
  else addEventListener('load', () => idle(next), { once: true });
}
