
export default function List() {

    const names = ["Mahbub", "Sabbir", "Emon"];

    return (
        <ul>
            {names.map((name) => {
                return (
                    <li key={name}>
                        {name}
                    </li>
                );
            })}
        </ul>
    );

}