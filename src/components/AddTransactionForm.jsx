const AddTransactionForm = () => {
  return (
    <form className="transaction-form">
      <div className="form-group">
        <label className="form-label" for="transaction-data">
          تاریخ
        </label>
        <div className="date-input-wrapper">
          <input
            className="form-input "
            type="text"
            name="date"
            id="transaction-data"
          />
          <img
            src="/imgs/Calendar.png"
            alt="آیکون تقویم"
            className="transaction-icon"
          />
        </div>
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
        />
      </div>
      <div className="transaction-type">
        <label className="form-label">نوع تراکنش</label>
        <div className="radio-options">
          <div className="radio-option">
            <input
              className="radio-input"
              type="radio"
              name="type"
              value="income"
            />
            <label className="form-label">درآمد</label>
          </div>
          <div className="radio-option amount-choice">
            <input
              className="radio-input"
              type="radio"
              name="type"
              value="expense"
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
        />
      </div>
      <div className="form-actions">
        <button type="button" className="cancel-button">
          انصراف
        </button>
        <button type="submit" className="submit-button">
          ثبت
        </button>
      </div>
    </form>
  );
};
export default AddTransactionForm;
