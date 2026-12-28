/*نمایش سهم کل هزینه و درامد به صورت جدا با استفاده از نمودار دایره ای*/
import { TransactionContext } from '../../context/TransactionContext';
import { useContext, useMemo } from 'react';
import { getTotalStats } from '../../utils/financialCalculations';
import { formatNumber } from '../../utils/formatNumber';
import { ResponsiveContainer, PieChart, Pie, Tooltip, Legend } from 'recharts';
import Styles from './Charts.module.css';
const IncomeExpensePieChart = () => {
  const { state } = useContext(TransactionContext);
  const totalStats = useMemo(() => {
    return getTotalStats(state);
  }, [state]);
  const chartData = [
    {
      name: 'درآمد',
      value: totalStats.totalIncome,
      fill: '#73346aff',
    },
    {
      name: 'هزینه',
      value: totalStats.totalExpense,
      fill: '#c42c4dff',
    },
  ];
  return (
    <div className={Styles.chartContainer}>
      {state.length === 0 ? (
        <p className={Styles.emptyChartMessage}>هنوز تراکنشی ثبت نشده است.</p>
      ) : (
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={130} label={{ position: 'outside', offset: 85, formatter: formatNumber }} labelLine={false}></Pie>
            <Tooltip />
            <Legend formatter={(value) => <span style={{ marginRight: 8 }}>{value}</span>} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};
export default IncomeExpensePieChart;
