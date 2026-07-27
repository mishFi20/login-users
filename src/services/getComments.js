async function  getComments(postId) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)

  if (!response.ok) {
    throw new Error("No se pudieron cargar los comentarios");
  }

  const data = await response.json()
  return data

}
export default getComments