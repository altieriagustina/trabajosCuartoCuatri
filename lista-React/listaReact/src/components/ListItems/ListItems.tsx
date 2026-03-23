import "./ListItems.css";

interface Usuario {
  id: number;
  name: string;
  username: string;
  email: string;
}

function ListaItems({ usuarios }: { usuarios: Usuario[] }) {
  return (
    <div className="list-items">
      {usuarios.map(user => (
        <div key={user.id} className="item">
          <h2>{user.name}</h2>
          <h3>{user.username}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default ListaItems;