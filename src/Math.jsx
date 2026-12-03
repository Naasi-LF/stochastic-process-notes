import katex from 'katex';

export function Math({ tex, display = false }) {
  const markup = katex.renderToString(tex, { displayMode: display });
  if (display) {
    return <div className="formula" dangerouslySetInnerHTML={{ __html: markup }} />;
  }
  return <span className="inline-math" dangerouslySetInnerHTML={{ __html: markup }} />;
}
