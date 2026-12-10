import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

it('renders the assessment starter and unmounts cleanly', () => {
  const div = document.createElement('div');
  ReactDOM.render(<App />, div);

  expect(div.querySelector('a').textContent).toBe('Learn React');
  expect(div.querySelector('code').textContent).toBe('src/App.jsx');

  ReactDOM.unmountComponentAtNode(div);
  expect(div.childElementCount).toBe(0);
});
