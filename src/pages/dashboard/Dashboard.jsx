/*کامبوننت صفحه داشبورد*/
import styles from './Dashboard.module.css';
import { TransactionContext } from '../../context/TransactionContext';
import { useContext } from 'react';
const Dashboard = () => {
  const { state } = useContext(TransactionContext);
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
            <p className={styles.statCardValue}>12000</p>
            <p className={styles.statCardDescription}>مجموع هزینه‌های ثبت شده در ماه جاری</p>
          </div>
          <div className={styles.statCardIcon}>
            <img src="./imgs/photo4.png" alt="هزینه" className={styles.statCardImage} />
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statCardHeader}>
            <h2 className={styles.statCardTitle}>درآمد این ماه</h2>
            <p className={styles.statCardValue}>1200</p>
            <p className={styles.statCardDescription}>مجموع درآمدهای ثبت شده در ماه جاری</p>
          </div>

          <div className={styles.statCardIcon}>
            <img src="./imgs/photo5.png" alt="درآمد" className={styles.statCardImage} />
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statCardHeader}>
            <h2 className={styles.statCardTitle}>تراز مالی این ماه</h2>
            <p className={styles.statCardValue}>12000</p>
            <p className={styles.statCardDescription}>اختلاف مجموع درآمد و هزینه ماه جاری</p>
          </div>
          <div className={styles.statCardIcon}>
            <img src="./imgs/photo6.png" alt="تراز مالی" className={styles.statCardImage} />
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statCardHeader}>
            <h2 className={styles.statCardTitle}>تعداد تراکنش‌های ماه جاری</h2>
            <p className={styles.statCardValue}>12000</p>
            <p className={styles.statCardDescription}>تعداد کل تراکنش‌های ثبت‌شده در ماه جاری</p>
          </div>
          <div className={styles.statCardIcon}>
            <img src="./imgs/photo7.png" alt="تعداد تراکنش‌ها" className={styles.statCardImage} />
          </div>
        </div>
      </div>
      <div className={styles.totalSummaryCard}>
          <h2 className={styles.totalSummaryTitle}>خلاصه وضعیت مالی کل</h2>
          <hr className={styles.bottomLine}/>
          <div className={styles.totalSummaryContent}>
            <div className={styles.totalSummaryItem}>
              <h3 className={styles.totalSummaryLabel}>مجموع کل درآمدها</h3>
              <p className={styles.totalSummaryValue}></p>
            </div>
            <div className={styles.totalSummaryItem}>
              <h3 className={styles.totalSummaryLabel}>مجموع کل هزینه‌ها</h3>
              <p className={styles.totalSummaryValue}></p>
            </div>
            <div className={styles.totalSummaryItem}>
              <h3 className={styles.totalSummaryLabel}>تراز مالی کل</h3>
              <p className={styles.totalSummaryValue}></p>
            </div>
            <div className={styles.totalSummaryItem}>
              <h3 className={styles.totalSummaryLabel}>تعداد کل تراکنش‌ها</h3>
              <p className={styles.totalSummaryValue}></p>
            </div>
          </div>
        </div>
    </div>
  );
};
export default Dashboard;
