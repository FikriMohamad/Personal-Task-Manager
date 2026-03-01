import React, { useContext } from 'react';
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButtons, 
  IonBackButton, IonButton, IonIcon, IonCard, IonCardHeader, 
  IonCardSubtitle, IonCardTitle, IonCardContent, IonImg, IonAlert 
} from '@ionic/react';
import { useParams, useHistory } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';
import { trash, create } from 'ionicons/icons';

const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { tasks, deleteTask } = useContext(TaskContext);
  const history = useHistory();
  const [showAlert, setShowAlert] = React.useState(false);

  const task = tasks.find(t => t.id === id);

  if (!task) return <IonPage><IonContent>Tugas tidak ditemukan.</IonContent></IonPage>;

  const handleDelete = () => {
    deleteTask(task.id);
    history.replace('/home');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start"><IonBackButton /></IonButtons>
          <IonTitle>Detail Tugas</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={() => history.push(`/edit/${task.id}`)}>
              <IonIcon icon={create} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonCard>
          {task.photoUri && <IonImg src={task.photoUri} />}
          <IonCardHeader>
            <IonCardSubtitle color={task.priority === 'High' ? 'danger' : 'primary'}>
              {task.priority} Priority - {task.category}
            </IonCardSubtitle>
            <IonCardTitle>{task.title}</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p><strong>Deadline:</strong> {new Date(task.deadline).toLocaleDateString()}</p>
            <p style={{ marginTop: '10px' }}>{task.description}</p>
            
            <IonButton expand="block" color="danger" fill="outline" className="ion-margin-top" onClick={() => setShowAlert(true)}>
              <IonIcon icon={trash} slot="start" /> Hapus Tugas
            </IonButton>
          </IonCardContent>
        </IonCard>

        <IonAlert
          isOpen={showAlert}
          header="Konfirmasi"
          message="Apakah Anda yakin ingin menghapus tugas ini?"
          buttons={[
            { text: 'Batal', role: 'cancel' },
            { text: 'Hapus', handler: handleDelete }
          ]}
          onDidDismiss={() => setShowAlert(false)}
        />
      </IonContent>
    </IonPage>
  );
};

export default TaskDetail;