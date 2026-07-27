import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'

import getComments from '../services/getComments'
import useRequest from '../hooks/useRequest'

import Loading from './Loading'
import Error from './Error'
import Header from './Header'

import { useSelector } from 'react-redux'

const Comments = () => {
  const { postId } = useParams() 
  const navigate = useNavigate()

  const { showData, error, loading } = useRequest(() => getComments(postId))
  const [comments, setComments] = useState([])

  useEffect(() => {
    async function loadComments() {
      if (postId) {
        const data = await showData()
        if (data) {
          setComments(data)
        }
      }
    }
    loadComments()
  }, [postId])

  return (
    <>
      {error && <Error />}
      {loading ? (
        <Loading />
        ):(
          <div className="container mt-4 mb-5">
            <button 
              onClick={() => navigate('/posts')} 
              className="btn btn-outline-primary mb-4"
            >
              &larr; Volver a Posts
            </button>

            <div className="card shadow-sm border-0 bg-light p-4">
              <h2 className="fs-4 fw-bold mb-3 text-primary">
                Comentarios del Post #{postId}
              </h2>
              <span className="badge bg-secondary mb-3 align-self-start">
                Total: {comments.length}
              </span>
              <div className="d-flex flex-column gap-3">
                {comments?.map(comment => (
                  <div key={comment.id} className="bg-white p-3 rounded shadow-sm border">
                    <h6 className="fw-bold mb-1 text-dark">{comment.name}</h6>
                    <p className="small text-muted mb-2">{comment.email}</p>
                    <p className="text-secondary mb-0">{comment.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) 
      }
    </>
  )
}

export default Comments