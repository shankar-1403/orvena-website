import { STATUS } from '../data/content.js';

export default function Status({ value }) {
  return (
    <span className="mr-2 inline-flex items-center gap-2 whitespace-nowrap text-[15px] font-bold before:size-3 before:rounded-full before:border-[2.5px] before:border-current">
      {STATUS[value]}
    </span>
  );
}
