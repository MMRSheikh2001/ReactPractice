

export default function TemperatureInput({scale, value, onChange}) {


    return (
        <div>
            <label >Scale Leve {scale}:</label>
            <input value={value} onChange={(e) => {
                return onChange(e.target.value);
            }} />
        </div>
    );
}