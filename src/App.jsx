import Navbar from './components/Navbar';
import Footer from './components/Footer';
import UserRoute from './Route/UserRoutes';
import { UserProvider } from './context/UserContext';

import WorkerRoute from './Route/WorkerRoutes';
// import AdminRoute from './Route/AdminRoute';

function App() {
  return (
    <UserProvider>
      <Navbar />
      <UserRoute />
      <WorkerRoute />
      {/* <AdminRoute /> */}
      {/* <Footer /> */}
    </UserProvider>
  );
}

export default App;
