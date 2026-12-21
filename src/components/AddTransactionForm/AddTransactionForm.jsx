import { useState, useContext } from 'react';
import './AddTransactionForm.css';
import { validateType, validateAmount, validateDate, validateDescription } from '../../utils/formvalidation';
import { TransactionContext } from '../../context/TransactionContext';
const AddTransactionForm = ({ handleModal }) => {
  const [date, setDate] = useState('');
  const [dateError, setDateError] = useState('');
  const [amount, setAmount] = useState('');
  const [amountError, setAmountError] = useState('');
  const [type, setType] = useState('');
  const [typeError, setTypeError] = useState('');
  const [description, setDescription] = useState('');
  const [descriptionError, setDescriptionError] = useState('');
  const { dispatch } = useContext(TransactionContext);
  const handleSubmit = (event) => {
    event.preventDefault();
    const isTypeValid = validateType(type, setTypeError);
    const isAmountValid = validateAmount(amount, setAmountError);
    const isDateValid = validateDate(date, setDateError);
    const isDescriptionValid = validateDescription(description, setDescriptionError);
    if (!isDateValid || !isAmountValid || !isTypeValid || !isDescriptionValid) {
      return;
    }
    const newTransaction = {
      id: crypto.randomUUID(),
      date,
      amount,
      type,
      description,
    };
    dispatch({
      type: 'ADD-TRANSACTION',
      payload: newTransaction,
    });
    handleModal(false);
  };
  return (
    <form className="transaction-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label className="form-label" htmlFor="transaction-data">
          تاریخ
        </label>
        <input
          className="form-input modal-form-input"
          type="text"
          name="date"
          id="transaction-data"
          value={date}
          required
          pattern="[0-9]{4}/[0-9]{1,2}/[0-9]{1,2}"
          onChange={(event) => {
            setDate(event.target.value);
            setDateError('');
          }}
          dir="ltr"
        />
        <img src="/imgs/Calendar.png" alt="آیکون تقویم" className="transaction-icon" />
      </div>
      <div className="date-error">{dateError}</div>
      <div className="form-group">
        <label className="form-label" htmlFor="transaction-amount">
          مبلغ (تومان)
        </label>
        <input
          className="form-input amount-input"
          type="number"
          id="transaction-amount"
          name="amount"
          value={amount}
          required
          min="1"
          step="1"
          onChange={(event) => {
            setAmount(event.target.value);
            setAmountError('');
          }}
          dir="ltr"
          onKeyDown={(event) => {
            if (event.key === 'e' || event.key === 'E') {
              event.preventDefault();
            }
          }}
        />
      </div>
      <div className="date-error">{amountError}</div>
      <div className="transaction-type">
        <label className="form-label">نوع تراکنش</label>
        <div className="radio-options">
          <div>
            <label className="form-label">
              <input
                className="radio-input radio"
                type="radio"
                name="type"
                value="income"
                required
                checked={type === 'income'}
                onChange={(event) => {
                  setType(event.target.value);
                  setTypeError('');
                }}
              />
              درآمد
            </label>
          </div>
          <div className=" amount-choice">
            <label className="form-label">
              <input
                className="radio"
                type="radio"
                name="type"
                value="expense"
                checked={type === 'expense'}
                onChange={(event) => {
                  setType(event.target.value);
                  setTypeError('');
                }}
              />
              هزینه
            </label>
          </div>
        </div>
      </div>
      <div className="date-error">{typeError}</div>
      <div className="form-group">
        <label className="form-label" htmlFor="transaction-description">
          شرح
        </label>
        <input
          className="form-input des-input"
          type="text"
          id="transaction-description"
          name="description"
          value={description}
          required
          onChange={(event) => {
            setDescription(event.target.value);
            setDescriptionError('');
          }}
        />
      </div>
      <div className="date-error">{descriptionError}</div>
      <div className="form-actions">
        <button type="button" className="cancel-button modal-button" onClick={() => handleModal(false)}>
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
