function Navbar({

  currentUser,
  onLogout,

}) {

  return (

    <div className="navbar">

      <div>

        <h1>
          Trending Products
        </h1>

        <p>
          Welcome back,
          {" "}
          {currentUser.fullname}
        </p>

      </div>

      <button onClick={onLogout}>
        Logout
      </button>

    </div>

  );
}

export default Navbar;