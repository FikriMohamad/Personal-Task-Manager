import React, { useContext, useState } from 'react';
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, 
  IonDatetime, IonList, IonItem, IonLabel, IonBadge, IonButtons, IonBackButton 
} from '@ionic/react';
import { TaskContext } from '../context/TaskContext';
import { format, isSameDay } from 'date-fns';

const CalendarView: React.FC = () => {
  const { tasks } = useContext(TaskContext);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString());

  // Filter tugas berdasarkan tanggal yang dipilih di kalender
  const tasksOnSelectedDate = tasks.filter(task => 
    isSameDay(new Date(task.deadline), new Date(selectedDate))
  );

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="tertiary">
          <IonButtons slot="start"><IonBackButton /></IonButtons>
          <IonTitle>Jadwal Tugas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        {/* Komponen Kalender Inline */}
        <IonDatetime 
          presentation="date" 
          value={selectedDate}
          onIonChange={e => setSelectedDate(e.detail.value as string)}
          highlightedDates={tasks.map(t => ({
            date: format(new Date(t.deadline), 'yyyy-MM-dd'),
            textColor: '#ffffff',
            backgroundColor: '#3880ff'
          }))}
        />

        <div className="ion-padding">
          <h3>Tugas pada {format(new Date(selectedDate), 'dd MMMM yyyy')}:</h3>
        </div>

        <IonList>
          {tasksOnSelectedDate.length > 0 ? (
            tasksOnSelectedDate.map(task => (
              <IonItem key={task.id} routerLink={`/detail/${task.id}`}>
                <IonLabel>
                  <h2>{task.title}</h2>
                  <p>{task.category}</p>
                </IonLabel>
                <IonBadge color={task.priority === 'High' ? 'danger' : 'primary'}>
                  {task.priority}
                </IonBadge>
              </IonItem>
            ))
          ) : (
            <p className="ion-padding">Tidak ada tugas untuk tanggal ini.</p>
          )}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default CalendarView;