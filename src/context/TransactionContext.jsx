import { useEffect } from 'react';
import { getInitialTransactions } from '../utils/transactionStorage';
import reducer from '../reducers/transactionReducer';
import { createContext, useReducer } from 'react';
export const TransactionContext = createContext();
export const TransactionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, undefined, getInitialTransactions);
  useEffect(() => {
    localStorage.setItem('expenseTrackerData', JSON.stringify(state));
  }, [state]);
  return <TransactionContext.Provider value={{ state, dispatch }}> {children}</TransactionContext.Provider>;
};
