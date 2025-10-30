import { Link } from "react-router-dom";

function Nav() {
  return (
    <div className="nav">
      <Link to="/">
        <button>Home</button>
      </Link>
    </div>
  );
}

export default Nav;
