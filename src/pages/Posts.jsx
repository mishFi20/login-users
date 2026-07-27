import { useEffect, useState } from 'react'

import { useNavigate } from 'react-router'

import getPosts from '../services/getPosts'
import useRequest from '../hooks/useRequest'

import Loading from '../components/Loading'
import Error from '../components/Error'
import Header from '../components/Header'

import { useDispatch, useSelector } from 'react-redux'
import { setPosts } from '../features/posts/postsSlice'

const Posts = () => {
  const { showData, error, loading } = useRequest(getPosts)
  const navigate = useNavigate()

  const dispatch = useDispatch()
  const posts = useSelector((state) => state.posts?.posts)

  useEffect(() => {
    async function showPosts() {
      const postsData = await showData()
      if (postsData) {
        dispatch(setPosts(postsData))
      }
    }
    showPosts()
  }, [])

  const handleGoToComments = (id) => {
    navigate(`/comentarios/${id}`)
  }

  return (
    <>
      {error && <Error />}
      {loading ? (
        <Loading />
        ):(
          <>
            <div className='container mt-4 mb-5'>
              <div className='row row-cols-1 row-cols-md-2 g-4'>
                {posts?.map(post => (
                  <div key={post.id} className='col'>
                    <div className='card h-100 shadow-sm border-0 bg-light'>
                      <div className='card-body text-center d-flex flex-column'>
                        <p className='text-bg-primary text-start bg-primary rounded-1 p-1' style={{width: 'fit-content'}}>
                          {`Post ${post.id}`}
                        </p>
                        <h2 className='card-title fs-5 fw-bold mb-3'>
                          {post.title}
                        </h2>
                        <p className='card-text fs-6 text-secondary flex-grow-1'>
                          {post.body}
                        </p>

                        <button
                          onClick={() => handleGoToComments(post.id)}
                          className='btn btn-outline-primary btn-sm mt-3'
                        >
                          Ver comentarios
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) 
      }
    </>
  )
}

export default Posts