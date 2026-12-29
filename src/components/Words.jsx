import { Fragment } from 'react';

/* A headline whose words rise into place one after another */
export default function Words({ text, as: Tag = 'h1', className = '', ...props }) {
  return (
    <Tag className={`words ${className}`} {...props}>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}><span><span style={{ '--i': i }}>{word}</span></span>{' '}</Fragment>
      ))}
    </Tag>
  );
}
