import { useState } from 'react';
import './AddTransactionForm.css';
const AddTransactionForm = ({ addTransaction, handleModal }) => {
  const [date, setDate] = useState('');
  const [dateError, setDateError] = useState('');
  const [amount, setAmount] = useState('');
  const [amountError, setAmountError] = useState('');
  const [type, setType] = useState('');
  const [typeError, setTypeError] = useState('');
  const [description, setDescription] = useState('');
  const validateType = () => {
    if (!type) {
      setTypeError('لطفاً نوع تراکنش را انتخاب کنید');
      return false;
    }
    setTypeError('');
    return true;
  };
  const validateAmount = () => {
    if (!amount) {
      setAmountError('لطفاً مبلغ را وارد کنید');
      return false;
    }
    if (Number(amount) <= 0 || !Number.isInteger(Number(amount))) {
      setAmountError('مبلغ باید عدد صحیح و بزرگ‌تر از صفر باشد');
      return false;
    }
    setAmountError('');
    return true;
  };
  const validateDate = () => {
    if (!date) {
      setDateError('تاریخ را وارد کنید');
      return false;
    }
    const parts = date.split('/');
    if (
      parts.length !== 3 ||
      !/^[0-9]{4}\/[0-9]{1,2}\/[0-9]{1,2}$/.test(date)
    ) {
      setDateError('فرمت تاریخ صحیح نیست');
      return false;
    }
    const month = Number(parts[1]);
    const day = Number(parts[2]);
    if (month < 1 || month > 12) {
      setDateError('ماه باید بین 1 تا 12 باشد');
      return false;
    }
    if (day < 1 || day > 31) {
      setDateError('روز باید بین 1 تا 31 باشد');
      return false;
    }
    setDateError('');
    return true;
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    const isValid = validateDate();
    const isAmountValid = validateAmount();
    const isTypeValid = validateType();
    if (!isValid || !isAmountValid || !isTypeValid) {
      return;
    }
    const newTransaction = {
      id: crypto.randomUUID(),
      date,
      amount: Number(amount),
      type,
      description,
    };
    addTransaction(newTransaction);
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
        <img
          src="/imgs/Calendar.png"
          alt="آیکون تقویم"
          className="transaction-icon"
        />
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
            <input
              className="radio-input"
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
            <label className="form-label">درآمد</label>
          </div>
          <div className=" amount-choice">
            <input
              type="radio"
              name="type"
              value="expense"
              checked={type === 'expense'}
              onChange={(event) => {
                setType(event.target.value);
                setTypeError('');
              }}
            />
            <label className="form-label">هزینه</label>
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
          onChange={(event) => setDescription(event.target.value)}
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
