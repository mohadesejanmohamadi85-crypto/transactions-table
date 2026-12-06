import { useState, useEffect } from 'react';
import TransactionTable from './components/TransactionTable';
const App = () => {
  const [transactionsList, setTransactions] = useState(() => {
    const saved = localStorage.getItem('expenseTrackerData');
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem(
      'expenseTrackerData',
      JSON.stringify(transactionsList)
    );
  }, [transactionsList]);
  const handleAddTransaction = (newTransaction) => {
    setTransactions((prevTransactions) => [
      ...prevTransactions,
      newTransaction,
    ]);
  };
  const handleDelete = (id) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((item) => item.id !== id)
    );
  };
  return (
    <TransactionTable
      transactionsList={transactionsList}
      addTransaction={handleAddTransaction}
      handleDelete={handleDelete}
    />
  );
};
export default App;
