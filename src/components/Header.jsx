import { useNavigate } from 'react-router';

import Dropdown from 'react-bootstrap/Dropdown'; 

import { useSelector, useDispatch } from 'react-redux'

const Header = () => {

  const user = useSelector((state) => state.user?.user)
  const dispatch = useDispatch()

  const navigate = useNavigate()

  const handlePerfil = () => {
    navigate('/perfil')
  }
  const handleLogout = () => {
    dispatch({ type: 'user/setUser', payload: null })
    navigate('/')
  }

  return (
    <header className="d-flex align-items-center justify-content-between p-3 bg-light">
      <div className='display-flex'>
        <img 
          src="https://cdn-icons-png.flaticon.com/512/11238/11238150.png" 
          alt="icono" 
          style={{ width: '40px' }} 
        />
      </div>
      <Dropdown>
        <Dropdown.Toggle variant="primary" id="dropdown-basic">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/456/456212.png" 
            alt="icono"
            style={{ width: '25px', height: '25px' }} 
         />
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.ItemText><strong>{user?.name}</strong></Dropdown.ItemText>
          <Dropdown.ItemText className="text-muted">{user?.email}</Dropdown.ItemText>
          <Dropdown.Divider />
          <Dropdown.Item onClick={handlePerfil}>Perfil</Dropdown.Item>
          <Dropdown.Item onClick={handleLogout}>Log out</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </header>
  );
};

export default Header;