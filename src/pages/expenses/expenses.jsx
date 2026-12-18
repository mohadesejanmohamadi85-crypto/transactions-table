/*کامبوننت صفحه هزینه ها:مدیریت وضعیت تراکنش با نمایش جدول تراکنش  ها*/
import { useState, useEffect } from 'react';
import TransactionTable from '../../components/TransactionTable/TransactionTable';
import { isValidTransaction } from '../../utils/validation';
const Expenses = () => {
  const [transactionsList, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('expenseTrackerData');
      if (!saved) return [];
      const parsedData = JSON.parse(saved);
      if (!Array.isArray(parsedData)) return [];
      return parsedData.filter(isValidTransaction);
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem('expenseTrackerData', JSON.stringify(transactionsList));
  }, [transactionsList]);
  const handleAddTransaction = (newTransaction) => {
    setTransactions((prevTransactions) => [...prevTransactions, newTransaction]);
  };
  const handleDelete = (id) => {
    setTransactions((prevTransactions) => prevTransactions.filter((item) => item.id !== id));
  };
  return <TransactionTable transactionsList={transactionsList} addTransaction={handleAddTransaction} handleDelete={handleDelete} />;
};
export default Expenses;
