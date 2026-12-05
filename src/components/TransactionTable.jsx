import './TransactionTable.css';
import Modal from './Modal';
import { useState } from 'react';
const TransactionTable = ({
  transactionsList,
  addTransaction,
  handleDelete,
}) => {
  const [showModal, setShowModal] = useState(false);
  const handleModal = (status) => {
    setShowModal(status);
  };
  return (
    <div className="app-wrapper">
      <div className="table-container">
        {showModal && (
          <Modal addTransaction={addTransaction} handleModal={handleModal} />
        )}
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
          <div className="transaction-table" dir="rtl" lang="fa">
            <div className="table-head">
              <div className="table-header">تاریخ</div>
              <div className="table-header">درآمد (تومان)</div>
              <div className="table-header">هزینه (تومان)</div>
              <div className="table-header">شرح</div>
              <div className="table-header"></div>
            </div>
            <div className="table-body">
              {transactionsList.map((item) => (
                <div key={item.id} className="table-row">
                  <div className="table-cell table-date">{item.date}</div>
                  <div className="income table-cell">
                    {item.type === 'income' ? (
                      <>
                        {item.amount}+
                        <span className="mobile-only-unit">تومان</span>
                      </>
                    ) : (
                      ''
                    )}
                  </div>
                  <div className="expense table-cell ">
                    {item.type === 'expense' ? (
                      <>
                        {item.amount}-
                        <span className="mobile-only-unit">تومان</span>
                      </>
                    ) : (
                      ''
                    )}
                  </div>
                  <div className="description-cell ">{item.description}</div>
                  <div className="delete-icon-row">
                    <div className="delete-icon-box">
                      <img
                        src="./imgs/Delete.png"
                        alt="آیکون حذف کردن"
                        className="delete-icon"
                        onClick={() => handleDelete(item.id)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default TransactionTable;
