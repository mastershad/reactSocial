import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import store from './redux/redux-store';
import App from './App';

test('renders the app shell with navigation', () => {
  render(
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  );

  expect(screen.getByText('Profile')).toBeInTheDocument();
  expect(screen.getByText('Messages')).toBeInTheDocument();
  expect(screen.getByText('Users')).toBeInTheDocument();
});
