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
      <div>
        <div>
          <h2>هزینه این ماه</h2>
          <img src="./imgs/photo4.png"></img>
        </div>
        <p></p>
        <p>مجموع هزینه های ماه جاری</p>
      </div>
      <div>
        <div>
          <h2> درآمد این ماه</h2>
          <img src="./imgs/photo5.png"></img>
        </div>
        <p></p>
        <p>محموع درآمدهای ماه جاری</p>
      </div>
      <div>
        <div>
          <h2>تراز مالی</h2>
          <img></img>
        </div>
        <p></p>
        <p>مجموع درآمد کل منهای هزینه کل</p>
      </div>
      <div>
        <div>
          <h2>تعداد تراکنش ها</h2>
          <img></img>
        </div>
        <p></p>
        <p>تعداد کل تراکنش های ثبت شده</p>
      </div>
    </div>
  );
};
export default Dashboard;
