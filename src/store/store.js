import { createStore } from 'redux';
import { ticTacToeReducer } from './reducer.js';

export const store = createStore(ticTacToeReducer);
