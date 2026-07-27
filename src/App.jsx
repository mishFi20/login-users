import { Outlet, useLocation } from 'react-router';

import Header from './components/Header';
import Login from './pages/Login';

import { useSelector } from 'react-redux'

function App() {
  const location = useLocation()

  const user = useSelector((state) => state.user?.user)

  return (
      <main>
        { user && location.pathname !== '/' && <Header />}
        { !user && !user?.id ? <Login/> : <Outlet/>}
      </main>
  )
}

export default App
