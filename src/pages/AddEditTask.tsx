import React, { useState, useContext, useEffect } from 'react';
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonInput, IonItem, 
  IonLabel, IonSelect, IonSelectOption, IonButton, IonDatetime, IonImg, 
  IonBackButton, IonButtons, IonTextarea 
} from '@ionic/react';
import { useHistory, useParams } from 'react-router-dom';
import { TaskContext, Task } from '../context/TaskContext';
import { usePhoto } from '../hooks/usePhoto';
import { camera } from 'ionicons/icons';
import { IonIcon } from '@ionic/react';

const AddEditTask: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const { tasks, addTask, updateTask } = useContext(TaskContext);
  const { takePhoto } = usePhoto();
  const history = useHistory();

  // State Form
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState(new Date().toISOString());
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [category, setCategory] = useState('General');
  const [photoUri, setPhotoUri] = useState<string | undefined>(undefined);

  // Load data jika mode EDIT
  useEffect(() => {
    if (id) {
      const taskToEdit = tasks.find(t => t.id === id);
      if (taskToEdit) {
        setTitle(taskToEdit.title);
        setDescription(taskToEdit.description);
        setDeadline(taskToEdit.deadline);
        setPriority(taskToEdit.priority);
        setCategory(taskToEdit.category);
        setPhotoUri(taskToEdit.photoUri);
      }
    }
  }, [id, tasks]);

  const handleTakePhoto = async () => {
    const uri = await takePhoto();
    setPhotoUri(uri);
  };

  const handleSave = () => {
    const taskData: Task = {
      id: id || Date.now().toString(),
      title,
      description,
      deadline,
      priority,
      category,
      photoUri
    };

    if (id) {
      updateTask(taskData);
    } else {
      addTask(taskData);
    }
    history.goBack();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton />
          </IonButtons>
          <IonTitle>{id ? 'Edit Tugas' : 'Tambah Tugas Baru'}</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Judul Tugas</IonLabel>
          <IonInput value={title} onIonInput={e => setTitle(e.detail.value!)} placeholder="Contoh: Belajar React" />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Deskripsi</IonLabel>
          <IonTextarea value={description} onIonInput={e => setDescription(e.detail.value!)} />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Deadline</IonLabel>
          <IonDatetime presentation="date" value={deadline} onIonChange={e => setDeadline(e.detail.value as string)} />
        </IonItem>

        <IonItem>
          <IonLabel>Prioritas</IonLabel>
          <IonSelect value={priority} onIonChange={e => setPriority(e.detail.value)}>
            <IonSelectOption value="High">Tinggi (High)</IonSelectOption>
            <IonSelectOption value="Medium">Sedang (Medium)</IonSelectOption>
            <IonSelectOption value="Low">Rendah (Low)</IonSelectOption>
          </IonSelect>
        </IonItem>

        <IonItem>
          <IonLabel>Kategori</IonLabel>
          <IonSelect value={category} onIonChange={e => setCategory(e.detail.value)}>
            <IonSelectOption value="Kuliah">Kuliah</IonSelectOption>
            <IonSelectOption value="Kerja">Kerja</IonSelectOption>
            <IonSelectOption value="Pribadi">Pribadi</IonSelectOption>
          </IonSelect>
        </IonItem>

        <div className="ion-margin-top">
          <IonButton expand="block" fill="outline" onClick={handleTakePhoto}>
            <IonIcon icon={camera} slot="start" />
            {photoUri ? 'Ganti Foto' : 'Ambil Foto Bukti'}
          </IonButton>
          {photoUri && <IonImg src={photoUri} style={{ marginTop: '10px', borderRadius: '8px' }} />}
        </div>

        <IonButton expand="block" className="ion-margin-top" onClick={handleSave}>
          Simpan Tugas
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default AddEditTask;