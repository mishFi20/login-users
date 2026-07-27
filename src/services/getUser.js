async function  getUsers(id) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)

  if (!response.ok) {
    throw new Error("No se pudieron cargar los usuarios");
  }

  const data = await response.json()
  return data

}
export default getUsers