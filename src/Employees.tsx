
interface Props {
   permission: boolean;
   employees: Employee[];
}

function Employees({ permission, employees }: Props) {
   return (
      <>
      {permission && (
         <ol>
            {employees.map(({id, name}) => (
               <li key={id}>{name}</li>
            ))}
         </ol>
      )}
      </>
   )

}

export default Employees