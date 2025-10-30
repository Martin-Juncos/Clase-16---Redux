import { useSelector } from "react-redux";
import Card from "./Card";

function Cards() {
  const users = useSelector((state) => state.usersCopy);
  return (
    <div className="cards">
      {users.map((user) => {
        return (
          <Card
            key={user.id}
            id={user.id}
            name={user.name}
            email={user.email}
          />
        );
      })}
    </div>
  );
}

export default Cards;
