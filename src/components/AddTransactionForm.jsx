import { useState } from 'react';
const AddTransactionForm = ({ addTransaction, handleModal }) => {
  const [date, setDate] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    const newTransaction = {
      date,
      amount,
      type,
      description,
    };
    addTransaction(newTransaction);
    handleModal(false);
  };
  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label" for="transaction-data">
          تاریخ
        </label>
        <input
          className="form-input modal-form-input"
          type="text"
          name="date"
          id="transaction-data"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
        <img
          src="/imgs/Calendar.png"
          alt="آیکون تقویم"
          className="transaction-icon"
        />
      </div>
      <div className="form-group">
        <label className="form-label" for="transaction-amount">
          مبلغ (تومان)
        </label>
        <input
          className="form-input amount-input"
          type="number"
          id="transaction-amount"
          name="amount"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />
      </div>
      <div className="transaction-type">
        <label className="form-label">نوع تراکنش</label>
        <div className="radio-options">
          <div className="radio-option  income-choice">
            <input
              className="radio-input"
              type="radio"
              name="type"
              value="income"
              checked={type === 'income'}
              onChange={(event) => setType(event.target.value)}
            />
            <label className="form-label">درآمد</label>
          </div>
          <div className="radio-option amount-choice">
            <input
              className="radio-input"
              type="radio"
              name="type"
              value="expense"
              checked={type === 'expense'}
              onChange={(event) => setType(event.target.value)}
            />
            <label className="form-label">هزینه</label>
          </div>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label" for="transaction-description">
          شرح
        </label>
        <input
          className="form-input "
          type="text"
          id="transaction-description"
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="form-actions">
        <button
          type="button"
          className="cancel-button modal-button"
          onClick={() => handleModal(false)}
        >
          انصراف
        </button>
        <button type="submit" className="submit-button modal-button">
          ثبت
        </button>
      </div>
    </form>
  );
};
export default AddTransactionForm;
