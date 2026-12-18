import { useSelector } from 'react-redux';

export function Rechercher() {

    const resultats = useSelector(
        state => state.liste
    );
    return (
        <div>
            <h3>Ordinateur trouvés:</h3>
<select multiple onChange={(e)=>(e.target.value)}>
                {resultats.map((x, i) => (
                    <option key={i}>
                        {x.Intitulé}
                    </option>
                ))}
            </select>
        </div>
    );
}