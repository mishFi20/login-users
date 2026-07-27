import { useNavigate } from 'react-router';

import Loading from '../components/Loading'
import Error from '../components/Error'
import Header from '../components/Header';

import useRequest from '../hooks/useRequest'

import { useSelector } from 'react-redux'

const Perfil = () => {
  const { showData, error, loading } = useRequest()
  const navigate = useNavigate()
  const user = useSelector((state) => state.user?.user)

  const handlePerfil = () => {
    navigate('/posts')
  }
  return (
    <>
      {error && <Error/>}
      {loading ? (
        <Loading/>
        ):(
        <div className="p-4">
          <h2 className='text-center mb-3'>Mi Perfil</h2>
          <div className='container d-flex flex-column gap-3'>
            <div className='d-flex gap-3'>
              <div className="bg-light text-center p-3 rounded-1 shadow-sm">
                <img src="https://cdn-icons-png.flaticon.com/512/711/711769.png" alt="foto de Usuario" style={{width: '16em'}}/>
              </div>
              <div className='d-flex flex-column flex-grow-1 gap-3 justify-content-evenly bg-light rounded-1 shadow-sm'>
                <p className='bg-light p-3'><strong>Name: </strong>{user?.name}</p>
                <p className='bg-light p-3'><strong>Username: </strong>{user?.username}</p>
                <p className='bg-light p-3'><strong>Email: </strong>{user?.email}</p>
              </div>
            </div>
            <div className="text-center mt-4">
              <div className='row d-flex justify-content-between'>
                <div className='col-auto d-flex flex-column flex-grow-1 gap-3'>
                  <div className='bg-light rounded-1 shadow-sm'>
                    <strong>Phone:</strong>
                    <p>{user?.phone}</p>
                  </div>
                  <div className='bg-light rounded-1 shadow-sm'>
                    <strong>Website:</strong>
                    <p>{user?.website}</p>
                  </div>
                  <div className='bg-light rounded-1 shadow-sm'>
                    <strong>City:</strong>
                    <p>{user?.address?.city}</p>
                  </div>
                </div>
                <div className='col-auto d-flex flex-column flex-grow-1 gap-3'>
                  <div className='bg-light rounded-1 shadow-sm'>
                    <strong>Street:</strong>
                    <p>{user?.address?.street}</p>
                  </div>
                  <div className='bg-light rounded-1 shadow-sm'>
                    <strong>Suite:</strong>
                    <p>{user?.address?.suite}</p>
                  </div>
                  <div className='bg-light rounded-1 shadow-sm'>
                    <strong>Company Name:</strong>
                    <p>{user?.company?.name}</p>
                  </div>
                </div>
              </div>
            </div>
            <button 
              className="btn btn-outline-primary mt-4 text-center" 
              onClick={handlePerfil}
            >
              Volver a las Publicaciones
            </button>
          </div>
        </div>
        ) 
      }
    </>
  );
};

export default Perfil;