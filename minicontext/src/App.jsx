import Login from "./components/login";
import UserContextProvider from "./context/usecontextprovider";

function App() {
  return (
    <UserContextProvider>
      <h1>react with chai</h1>
      <Login />
    </UserContextProvider>
  );
}

export default App;