import { useState } from 'react';
import { transactions } from './data/transactions';
import TransactionTable from './components/TransactionTable';
const App = () => {
  const [transactionsList, setTransactions] = useState(transactions);
  const handleAddTransaction = (newTransaction) => {
    setTransactions((prevTransactions) => [
      ...prevTransactions,
      newTransaction,
    ]);
  };
  return (
    <TransactionTable
      transactionsList={transactionsList}
      addTransaction={handleAddTransaction}
    />
  );
};
export default App;
