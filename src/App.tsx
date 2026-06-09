import { useEffect, useState } from "react"
import axios from "axios";
import Form from "./Form";
import Employees from "./Employees";

const getEmployees = async () => {
  const res = await axios.get('https://jsonplaceholder.typicode.com/users')
  if (res.request.status !== 200) throw new Error('Response error');
  const names = res.data.map((item: Employee) => {
    return {
      id: item.id,
      name: item.name
    }
  })
  return names;
}

const initialUser = {
  username: "",
  password: ""
}

function App() {
  const [user, setUser] = useState(initialUser)
  const [permission, setPermission] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [employees, setEmployees] = useState([]);


  useEffect(() => {
    getEmployees()
      .then(data => setEmployees(data))
  }, [])


  const handleSubmit = (e:FormEvent) => {
    e.preventDefault();
    if(user.password !== '123') {
      setLoginError(true);
      return;
    };
    setPermission(true);
  }

  const handleInputChange = (e:ChangeEvent) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  }

  return (
    <section>
      <Form user={user} handleInputChange={handleInputChange} handleSubmit={handleSubmit} loginError={loginError} />
      <Employees employees={employees} permission={permission} />
    </section>

  )
}

export default App
