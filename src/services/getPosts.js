async function  getPosts() {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts`)

  if (!response.ok) {
    throw new Error("No se pudieron cargar los usuarios");
  }

  const data = await response.json()
  return data

}
export default getPosts