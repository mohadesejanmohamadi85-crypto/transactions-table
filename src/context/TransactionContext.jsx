import { createContext } from 'react';
import { useReducer } from 'react';
export const transactionContext = createContext();
export const TransactionProvider = () => {
  return <transactionContext.Provider value={{stste,dispatch}}></transactionContext.Provider>;
};
