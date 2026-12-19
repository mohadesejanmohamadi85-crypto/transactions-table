import {getInitialTransactions} from '../utils/transactionStorage';
import reducer from '../reducers/transactionReducer';
import { createContext, useReducer } from 'react';
export const TransactionContext = createContext();
export const TransactionProvider = ({children}) => {
const [state, dispatch] = useReducer(reducer,undefined, getInitialTransactions);
  return <TransactionContext.Provider value={{ state, dispatch }}> {children}</TransactionContext.Provider>;
};
