import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { TaskProvider } from './context/TaskContext';

/* Import Halaman */
import Home from './pages/Home';
import AddEditTask from './pages/AddEditTask';
import TaskDetail from './pages/TaskDetail';
import CalendarView from './pages/CalendarView';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    {/* TaskProvider membungkus semua halaman agar data tersinkronisasi */}
    <TaskProvider>
      <IonReactRouter>
        <IonRouterOutlet>
          {/* Rute untuk Halaman Utama */}
          <Route exact path="/home" component={Home} />
          
          {/* Rute untuk Tambah Tugas */}
          <Route exact path="/add" component={AddEditTask} />
          
          {/* Rute untuk Edit Tugas (menggunakan parameter ID) */}
          <Route exact path="/edit/:id" component={AddEditTask} />
          
          {/* Rute untuk Detail Tugas */}
          <Route exact path="/detail/:id" component={TaskDetail} />
          
          {/* Rute untuk Tampilan Kalender */}
          <Route exact path="/calendar" component={CalendarView} />
          
          {/* Redirect otomatis ke /home saat aplikasi dibuka */}
          <Route exact path="/">
            <Redirect to="/home" />
          </Route>
        </IonRouterOutlet>
      </IonReactRouter>
    </TaskProvider>
  </IonApp>
);

export default App;