/*محاسیه امار مالی*/
export const calculateMonthlyStats = (state) => {
  const today = new Date();
  const persianToday = today.toLocaleDateString('en-US-u-ca-persian').replace('AP', '');
  const currentYear = Number(persianToday.split('/')[2]);
  const currentMonth = Number(persianToday.split('/')[0]);
  const currentMonthTransactions = state.filter((item) => {
    const [year, month, day] = item.date.split('/');
    return Number(year) === currentYear && Number(month) === currentMonth;
  });
  const monthlyTransactionCount = currentMonthTransactions.length;
  const monthlyExpense = currentMonthTransactions.filter((item) => item.type === 'expense').reduce((sum, item) => sum + Number(item.amount), 0);
  const monthlyIncome = currentMonthTransactions.filter((item) => item.type === 'income').reduce((sum, item) => sum + Number(item.amount), 0);
  const monthlyBalance = monthlyIncome - monthlyExpense;
  return {
    monthlyExpense,
    monthlyIncome,
    monthlyTransactionCount,
    monthlyBalance,
  };
};
export const getTotalStats = (state) => {
  const totalIncome = state.filter((item) => item.type === 'income').reduce((sum, item) => sum + Number(item.amount), 0);
  const totalExpense = state.filter((item) => item.type === 'expense').reduce((sum, item) => sum + Number(item.amount), 0);
  const totalBalance = totalIncome - totalExpense;
  const totalTransactionCount = state.length;
  return {
    totalIncome,
    totalExpense,
    totalBalance,
    totalTransactionCount,
  };
};
