/*نمایش و مقایسه کل هزینه و درامد هر ماه
با استفاده از نمودار میله ای
*/
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { TransactionContext } from '../../context/TransactionContext';
import { useContext } from 'react';
import { formatNumber } from '../../utils/formatNumber';
import Styles from './Charts.module.css';
const months = {
  1: 'فروردین',
  2: 'اردیبهشت',
  3: 'خرداد',
  4: 'تیر',
  5: 'مرداد',
  6: 'شهریور',
  7: 'مهر',
  8: 'آبان',
  9: 'آذر',
  10: 'دی',
  11: 'بهمن',
  12: 'اسفند',
};
const IncomeExpenseChart = () => {
  const { state } = useContext(TransactionContext);
  const monthlyData = state.reduce((result, item) => {
    const [year, month, day] = item.date.split('/');
    const monthNumber = Number(month);
    if (!result[monthNumber]) {
      result[monthNumber] = {
        income: 0,
        expense: 0,
      };
    }
    console.log(item.type, item.amount);
    if (item.type === 'income') {
      result[monthNumber].income += Number(item.amount);
    } else if (item.type === 'expense') {
      result[monthNumber].expense += Number(item.amount);
    }
    console.log(result);
    return result;
  }, {});
  const chartData = Object.entries(monthlyData).map(([month, values]) => ({
    month: months[Number(month)],
    income: values.income,
    expense: values.expense,
  }));
  return (
    <div className={Styles.chartContainer}>
      {state.length === 0 ? (
        <p className={Styles.emptyChartMessage}>هنوز تراکنشی ثبت نشده است؛ برای مشاهده نمودار، اولین تراکنش خود را ثبت کنید.</p>
      ) : (
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData} margin={{ left: 20, top: 25 }}>
            <XAxis dataKey="month" stroke="#4c297aff" tick={{ fill: '#ffefefff', fontFamily: 15 }} tickLine={false} />
            <YAxis stroke="#341d62ff" tick={{ fill: '#1d1414ff', fontFamily: 15 }} tickMargin={70} tickLine={false} padding={{ bottom: 3 }} tickFormatter={formatNumber} />
            <Tooltip />
            <Bar dataKey="income" fill="#73346aff" name="درآمد" barSize={40} />
            <Bar dataKey="expense" fill="#c42c4dff" name="هزینه" barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};
export default IncomeExpenseChart;
