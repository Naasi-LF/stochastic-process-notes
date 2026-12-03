import { renderToStaticMarkup } from 'react-dom/server';
import { App } from './App.jsx';

export function render(chapter) {
  return renderToStaticMarkup(<App chapter={chapter} />);
}
