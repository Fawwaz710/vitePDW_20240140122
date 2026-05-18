import { useEffect, useState } from "react";

import LoginPage from "./pages/LoginPage";
import CatalogPage from "./pages/CatalogPage";

import usersData from "./data/users";
import productsData from "./data/products";

function App() {

  const [page, setPage] = useState("login");

  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  const [currentUser, setCurrentUser] =
    useState(null);

  useEffect(() => {

    setUsers(usersData);
    setProducts(productsData);

  }, []);

  const handleLogin = (
    fullname,
    password
  ) => {

    const user = users.find(
      (item) =>
        item.fullname.toLowerCase() ===
        fullname.toLowerCase() &&
        item.password === password
    );

    if(user){

      setCurrentUser(user);

      setPage("catalog");

      return true;
    }

    return false;
  };

  const handleLogout = () => {

    setCurrentUser(null);

    setPage("login");
  };

  return (
    <>
      {page === "login" ? (

        <LoginPage
          onLogin={handleLogin}
        />

      ) : (

        <CatalogPage
          currentUser={currentUser}
          products={products}
          onLogout={handleLogout}
        />

      )}
    </>
  );
}

export default App;