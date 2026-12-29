import { STATUS } from '../data/content.js';

export default function Status({ value }) {
  return (
    <span className="pulse-dot mr-2 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/16 py-1 pl-2.5 pr-3 text-[14px] font-bold ring-1 ring-inset ring-current/30 before:size-2 before:rounded-full before:bg-current">
      {STATUS[value]}
    </span>
  );
}
