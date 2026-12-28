/*کامبوننت صفحه داشبورد*/
import styles from './Dashboard.module.css';
import { calculateMonthlyStats } from '../../utils/financialCalculations';
import { TransactionContext } from '../../context/TransactionContext';
import { useContext, useMemo } from 'react';
import IncomeExpenseChart from '../../components/charts/IncomeExpenseChart';
import { getTotalStats } from '../../utils/financialCalculations';
import { formatNumber } from '../../utils/formatNumber';
import IncomeExpensePieChart from '../../components/charts/IncomeExpensePieChart';
const Dashboard = () => {
  const { state } = useContext(TransactionContext);
  const mothlyStates = useMemo(() => {
    return calculateMonthlyStats(state);
  }, [state]);
  const totalStates = useMemo(() => {
    return getTotalStats(state);
  }, [state]);
  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.dashboardContent}>
        <div className={styles.dashboardHeader}>
          <div className={styles.headerTop}>
            <span className={styles.dashboardTitle}>داشبورد</span>
            <div className={styles.dashboardActions}>
              <div className={styles.themeIconBox}>
                <img className={styles.themeIcon} alt="تغییر تم" src="./imgs/photo1.png" />
              </div>
              <div className={styles.notificationIconBox}>
                <img className={styles.notificationIcon} alt="اعلان‌ها" src="./imgs/photo2.png" />
              </div>
            </div>
          </div>
          <div className={styles.welcomeContent}>
            <h1 className={styles.welcomeTitle}>به داشبورد مالی خوش آمدید!</h1>
            <div className={styles.welcomeIconBox}>
              <img className={styles.welcomeIcon} src="./imgs/photo3.png" alt="ایکون خوش امادگویی" />
            </div>
          </div>
          <p className={styles.welcomeDescription}>در این بخش می‌توانید وضعیت درآمدها و هزینه‌های خود را مشاهده کنید.</p>
        </div>
      </div>
      <div className={styles.statCardsContainer}>
        <div className={styles.statCard}>
          <div className={styles.statCardHeader}>
            <h2 className={styles.statCardTitle}>هزینه این ماه</h2>
            <p className={styles.statCardValue}>{formatNumber(mothlyStates.monthlyExpense)}</p>
            <p className={styles.statCardDescription}>مجموع هزینه‌های ثبت شده در ماه جاری</p>
          </div>
          <div className={styles.statCardIcon}>
            <img src="./imgs/photo4.png" alt="هزینه" className={styles.statCardImage} />
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statCardHeader}>
            <h2 className={styles.statCardTitle}>درآمد این ماه</h2>
            <p className={styles.statCardValue}>{formatNumber(mothlyStates.monthlyIncome)}</p>
            <p className={styles.statCardDescription}>مجموع درآمدهای ثبت شده در ماه جاری</p>
          </div>
          <div className={styles.statCardIcon}>
            <img src="./imgs/photo5.png" alt="درآمد" className={styles.statCardImage} />
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statCardHeader}>
            <h2 className={styles.statCardTitle}>تراز مالی این ماه</h2>
            <p className={styles.statCardValue}>{formatNumber(mothlyStates.monthlyBalance)}</p>
            <p className={styles.statCardDescription}>اختلاف مجموع درآمد و هزینه ماه جاری</p>
          </div>
          <div className={styles.statCardIcon}>
            <img src="./imgs/photo6.png" alt="تراز مالی" className={styles.statCardImage} />
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statCardHeader}>
            <h2 className={styles.statCardTitle}>تعداد تراکنش ها</h2>
            <p className={styles.statCardValue}>{mothlyStates.monthlyTransactionCount}</p>
            <p className={styles.statCardDescription}>تعداد کل تراکنش‌های ثبت‌شده در ماه جاری</p>
          </div>
          <div className={styles.statCardIcon}>
            <img src="./imgs/photo7.png" alt="تعداد تراکنش‌ها" className={styles.statCardImage} />
          </div>
        </div>
      </div>
      <div className={styles.totalSummaryCard}>
        <h2 className={styles.totalSummaryTitle}>خلاصه وضعیت مالی کل</h2>
        <hr className={styles.bottomLine} />
        <div className={styles.totalSummaryContent}>
          <div className={styles.totalSummaryItem}>
            <h3 className={styles.totalSummaryLabel}>مجموع کل درآمدها</h3>
            <p className={styles.totalSummaryValue}>{formatNumber(totalStates.totalIncome)}</p>
          </div>
          <div className={styles.totalSummaryItem}>
            <h3 className={styles.totalSummaryLabel}>مجموع کل هزینه‌ها</h3>
            <p className={styles.totalSummaryValue}>{formatNumber(totalStates.totalExpense)}</p>
          </div>
          <div className={styles.totalSummaryItem}>
            <h3 className={styles.totalSummaryLabel}>تراز مالی کل</h3>
            <p className={styles.totalSummaryValue}>{formatNumber(totalStates.totalBalance)}</p>
          </div>
          <div className={styles.totalSummaryItem}>
            <h3 className={styles.totalSummaryLabel}>تعداد کل تراکنش‌ها</h3>
            <p className={styles.totalSummaryValue}>{totalStates.totalTransactionCount}</p>
          </div>
        </div>
      </div>
      <div className={styles.chartsContainer}>
        <IncomeExpenseChart />
        <IncomeExpensePieChart />
      </div>
    </div>
  );
};
export default Dashboard;
