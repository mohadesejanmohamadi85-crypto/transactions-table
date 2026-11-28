import { transactions } from '../data/transactions';
import './TransactionTable.css';
import { useState } from 'react';
import AddTransactionForm from './AddTransactionForm';
const TransactionTable = () => {
  const [showModal, setShowModal] = useState(false);
  const handleModal = (status) => {
    setShowModal(status);
  };
  const renderModal = () => {
    return (
      <div className="modal-overlay">
        <div className="modal-content">
          <div className="close-icon">
            <h2 className="form-title">افزودن تراکنش</h2>
            <img src="./imgs/Vector.png " alt="ایکون ضربدر" />
          </div>
          <AddTransactionForm />
        </div>
      </div>
    );
  };
  return (
    <div className="app-wrapper">
      <div className="table-container">
        {showModal && renderModal()}
        <div className="table-toolbar">
          <h1 className="page-title">تراکنش‌ها</h1>
          <button
            className="add-transaction-btn"
            onClick={() => handleModal(true)}
          >
            <img src="./imgs/Plus.png" alt="plus" />
            افزودن تراکنش
          </button>
        </div>

        <table className="transaction-table" dir="rtl" lang="fa">
          <thead className="table-head">
            <tr>
              <th className="table-header">تاریخ</th>
              <th className="table-header">درآمد (تومان)</th>
              <th className="table-header">هزینه (تومان)</th>
              <th className="table-header">شرح</th>
            </tr>
          </thead>
          <tbody className="table-body">
            {transactions.map((item) => (
              <tr key={item.id} className="table-row">
                <td className="table-cell table-date">{item.date}</td>
                <td className="income table-cell">
                  {item.type === 'income' ? (
                    <>
                      {' '}
                      {item.amount}+{' '}
                      <span className="mobile-only-unit">تومان</span>
                    </>
                  ) : (
                    ''
                  )}
                </td>
                <td className="expense table-cell">
                  {item.type === 'expense' ? (
                    <>
                      {' '}
                      {item.amount}-
                      <span className="mobile-only-unit">تومان</span>{' '}
                    </>
                  ) : (
                    ''
                  )}
                </td>
                <td className="description-cell">{item.description}</td>
                <img src="./imgs/Delete.png" alt="" />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default TransactionTable;
