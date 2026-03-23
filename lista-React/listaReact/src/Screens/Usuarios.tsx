import { useState, useEffect } from "react";
import ListItems from "../components/ListItems/ListItems";

interface Usuario {
    id: number;
    name: string;
    username: string;
    email: string;
}

function Usuarios() {

    const [data, setData] = useState<Usuario[]>([]);
    const [loading, setLoading] = useState(true);

    const APIUrl = "https://jsonplaceholder.typicode.com/users";

    const getUsers = async (): Promise<void> => {
        try {
            const response = await fetch(APIUrl);
            const data = await response.json();
            setData(data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching users:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        getUsers();
    }, []);

    if (loading) return <p>Cargando...</p>;

    return (
        <div> <ListItems usuarios={data} /></div>
    )
}

export default Usuarios