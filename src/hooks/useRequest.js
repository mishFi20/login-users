import { useState } from 'react';

function useRequest(request) {

  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  async function showData(param) {
    try {
      setLoading(true)
      setError(false)
      const response = await request(param)
      setData(response)
      return response
    } catch (error) {
      setError(true)
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return {
      error,
      loading,
      showData
  }
}

export default useRequest;