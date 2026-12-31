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
    if (item.type === 'income') {
      result[monthNumber].income += Number(item.amount);
    } else if (item.type === 'expense') {
      result[monthNumber].expense += Number(item.amount);
    }
    return result;
  }, {});
  console.log('mmmm', monthlyData);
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
            <XAxis dataKey="month" stroke="#334155" tick={{ fill: '#e2e8f0', fontSize: 15 }} tickLine={false} />
            <YAxis stroke="#334155" tick={{ fill: '#cbd5e1', fontSize: 15 }} tickMargin={70} tickLine={false} padding={{ bottom: 3 }} tickFormatter={formatNumber} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #38bdf8',
                borderRadius: '12px',
                color: '#f8fafc',
              }}
              itemStyle={{ color: '#e2e8f0' }}
              labelStyle={{ color: '#38bdf8', fontWeight: 'bold' }}
            />
            <Bar dataKey="income" fill="#38bdf8" name="درآمد" barSize={40} radius={[6, 6, 0, 0]} />
            <Bar dataKey="expense" fill="#f43f5e" name="هزینه" barSize={40} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};
export default IncomeExpenseChart;
