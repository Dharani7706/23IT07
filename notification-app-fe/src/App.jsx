import Navbar from './components/Navbar'
import NotificationsPage from './pages/NotificationsPage'
import useNotifications from './hooks/useNotifications'
import NotificationFilter from './components/NotificationFilter'
export default function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: 'center' }}>Notification App</h1>
      <Navbar />
    </div>
  )
}