
interface Props {
   user: User,
   handleInputChange: (e: ChangeEvent) => void,
   handleSubmit: (e: FormEvent) => void,
   loginError: boolean
}

function Form({ user, handleInputChange, handleSubmit, loginError }: Props) {   
   return (
      <form onSubmit={handleSubmit}>
         <label htmlFor="username">Usuario</label>
         <input id="username" type="text" name="username" value={user.username} onChange={handleInputChange} />
         <label htmlFor="password">Contraseña</label>
         <input id="password" type="password" name="password" value={user.password} onChange={handleInputChange} />
         <button type="submit">Submit</button>
         {loginError && <p style={{ color: 'red' }}>Error al iniciar sesión</p>}
      </form>
   )
}

export default Form