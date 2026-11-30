import './TransactionTable.css';
import { useState } from 'react';
import AddTransactionForm from './AddTransactionForm';
const TransactionTable = ({ transactionsList, addTransaction }) => {
  const [showModal, setShowModal] = useState(false);
  const handleModal = (status) => {
    setShowModal(status);
  };
  const renderModal = () => {
    return (
      <div className="modal-overlay">
        <div className="modal-content">
          <div className="close-icon">
             <img
              src="./imgs/Line 1.png"
              alt="آیکون خط"
              className="line-icon"
            />
            <h2 className="form-title">افزودن تراکنش</h2>
            <img
              src="./imgs/Vector.png"
              alt="آیکون ضربدر"
              className="close-icon-modal"
            />
          </div>
          <AddTransactionForm
            addTransaction={addTransaction}
            handleModal={handleModal}
          />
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
            <img src="./imgs/pluss.png" alt="plus" />
            افزودن تراکنش
          </button>
        </div>
        {transactionsList.length === 0 ? (
          <div className="empty-transactions">
            <p className="empty-transactions-text">
              <img src="./imgs/icon.png" alt="circle-alert" />
              شما هنوز تراکنشی وارد نکرده‌اید
            </p>
          </div>
        ) : (
          <table className="transaction-table" dir="rtl" lang="fa">
            <thead className="table-head">
              <tr className="table-header-row">
                <th className="table-header">تاریخ</th>
                <th className="table-header">درآمد (تومان)</th>
                <th className="table-header">هزینه (تومان)</th>
                <th className="table-header">شرح</th>
              </tr>
            </thead>
            <tbody className="table-body">
              {transactionsList.map((item) => (
                <tr key={item.id} className="table-row">
                  <td className="table-cell table-date common-cell">
                    {item.date}
                  </td>
                  <td className="income table-cell">
                    {item.type === 'income' ? (
                      <>
                        {item.amount}+
                        <span className="mobile-only-unit">تومان</span>
                      </>
                    ) : (
                      ''
                    )}
                  </td>
                  <td className="expense table-cell common-cell">
                    {item.type === 'expense' ? (
                      <>
                        {item.amount}-
                        <span className="mobile-only-unit">تومان</span>
                      </>
                    ) : (
                      ''
                    )}
                  </td>
                  <td className="description-cell common-cell">
                    {item.description}
                  </td>
                  <td className="delete-icon-row">
                    <div className="delete-icon-box">
                      <img
                        src="./imgs/Delete.png"
                        alt="آیکون حذف کردن"
                        className="delete-icon"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
export default TransactionTable;
