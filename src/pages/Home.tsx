import React, { useContext, useState, useEffect } from 'react';
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonItem, 
  IonLabel, IonFab, IonFabButton, IonIcon, IonSearchbar, IonBadge, IonButtons, IonButton,
  IonGrid, IonRow, IonCol, 
  IonItemSliding, IonItemOptions, IonItemOption 
} from '@ionic/react';
import { 
  add, calendarOutline, moonOutline, 
  checkmarkCircleOutline, trashOutline 
} from 'ionicons/icons';
import { TaskContext } from '../context/TaskContext';
import './Home.css';

const Home: React.FC = () => {
  const { tasks, deleteTask } = useContext(TaskContext);
  const [searchText, setSearchText] = useState('');
  const [isDark, setIsDark] = useState(false);

  // Inisialisasi Dark Mode saat aplikasi dibuka
  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode') === 'enabled';
    setIsDark(savedMode);
    document.body.classList.toggle('dark', savedMode);
  }, []);

  // Fungsi Toggle Dark Mode
  const toggleDarkMode = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.body.classList.toggle('dark', nextDark);
    localStorage.setItem('darkMode', nextDark ? 'enabled' : 'disabled');
  };

  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 11) return 'Selamat Pagi';
    if (hour < 15) return 'Semangat Siang';
    if (hour < 19) return 'Selamat Sore';
    return 'Selamat Beristirahat';
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar color="primary" className="main-toolbar">
          <IonTitle size="large">My Tasks</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={toggleDarkMode}>
              {/* Tetap menggunakan moonOutline, warna berubah jika aktif (kuning saat dark) */}
              <IonIcon 
                slot="icon-only" 
                icon={moonOutline} 
                style={{ color: isDark ? '#f1c40f' : 'white' }} 
              />
            </IonButton>
            <IonButton routerLink="/calendar">
              <IonIcon slot="icon-only" icon={calendarOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
        <IonToolbar color="primary">
          <IonSearchbar 
            placeholder="Cari tugas Anda..." 
            className="custom-searchbar"
            value={searchText} 
            onIonInput={(e) => setSearchText(e.detail.value!)} 
          />
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding-horizontal gray-bg">
        <IonGrid fixed>
          <IonRow className="ion-justify-content-center">
            <IonCol size="12" sizeMd="10" sizeLg="8" sizeXl="6">
              
              <div className="welcome-text">
                <h1>{getGreeting()}! 👋</h1>
                <p>Anda memiliki <b>{filteredTasks.length}</b> tugas hari ini.</p>
              </div>

              <IonList lines="none" className="task-list">
                {filteredTasks.length > 0 ? filteredTasks.map(task => (
                  <IonItemSliding key={task.id} className="task-card">
                    <IonItem routerLink={`/detail/${task.id}`} detail={false} className="task-item-inner">
                      <div className={`priority-line ${task.priority.toLowerCase()}`} />
                      <IonLabel className="ion-padding-start">
                        <h2 className="task-title">{task.title}</h2>
                        <p className="task-date">
                          {new Date(task.deadline).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                        </p>
                        <IonBadge mode="ios" color="light" className="cat-badge">{task.category}</IonBadge>
                      </IonLabel>
                      <IonBadge color={task.priority === 'High' ? 'danger' : 'primary'} slot="end" className="priority-badge">
                        {task.priority}
                      </IonBadge>
                    </IonItem>

                    <IonItemOptions side="end">
                      <IonItemOption color="danger" onClick={() => deleteTask(task.id)} className="delete-option">
                        <IonIcon slot="icon-only" icon={trashOutline} />
                      </IonItemOption>
                    </IonItemOptions>
                  </IonItemSliding>
                )) : (
                  <div className="empty-state">
                    <IonIcon icon={checkmarkCircleOutline} />
                    <h3>Semua Beres!</h3>
                    <p>Waktunya bersantai atau buat tugas baru.</p>
                  </div>
                )}
              </IonList>

            </IonCol>
          </IonRow>
        </IonGrid>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton routerLink="/add" className="main-fab">
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Home;