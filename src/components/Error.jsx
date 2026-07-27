import React from 'react'

const Error = ({ error }) => {

    function refreshPage () {
        window.location.reload()
    }

  return (
    <div className="w-full d-flex justify-content-center align-items-center flex-column text-2xl gap-4">
      <p>⚠️</p>
      <p>Algo salio mal, intenta de nuevo</p>
      <button className="bg-white  border border-black rounded-sm cursor-pointer px-4 py-2" onClick={refreshPage}>Recargar</button>
    </div> 
  )
}

export default Error