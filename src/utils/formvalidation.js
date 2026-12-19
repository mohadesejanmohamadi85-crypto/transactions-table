/*اضافه کردن اعتبارسنجی فرم و مدیریت خطاها.*/
export const validateType = (type, setTypeError) => {
  if (!type) {
    setTypeError('لطفاً نوع تراکنش را انتخاب کنید');
    return false;
  }
  setTypeError('');
  return true;
};
export const validateAmount = (amount, setAmountError) => {
  if (!amount) {
    setAmountError('لطفاً مبلغ را وارد کنید');
    return false;
  }
  if (
    Number(amount) <= 0 ||
    !Number.isInteger(Number(amount))
  ) {
    setAmountError('مبلغ باید عدد صحیح و بزرگ‌تر از صفر باشد');
    return false;
  }
  setAmountError('');
  return true;
};
export const validateDate = (date, setDateError) => {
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
export const validateDescription = (description, setDescriptionError) => {
  if (!description.trim()) {
    setDescriptionError('لطفاً توضیحات را وارد کنید');
    return false;
  }
  setDescriptionError('');
  return true;
};

