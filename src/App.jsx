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
  const handleDelete = (id) => {
  setTransactions((transactions) =>
    transactions.filter((item) => item.id !== id)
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
