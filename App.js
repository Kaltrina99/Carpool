import React from 'react';
import { createStore } from 'redux';
import { Provider } from 'react-redux';
import RootStack from './src/RootStack';
import dataReducer from './src/reducer';

const store = createStore(dataReducer);

export default function App() {
  return (
    <Provider store={store}>
      <RootStack />
    </Provider>
  );
}

