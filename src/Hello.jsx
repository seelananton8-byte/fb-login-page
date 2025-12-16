function Home() {
  const username = localStorage.getItem("username");
  return <h1>Hi! Hello {username}</h1>;
}
export default Home