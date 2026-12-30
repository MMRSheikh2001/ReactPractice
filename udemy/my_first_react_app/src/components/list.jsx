
export default function List(){

    const name=["Mahbub","Sabbir","Emon"];

    return (
        <ul>
            {name.map((name)=>{
               return (
                <li>
                    {name}
                </li>
               );
            })}
        </ul>
    );

}