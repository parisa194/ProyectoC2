import { useState } from 'react';

function Counter() {
    const [contador, setContador] = useState(0);
    const [mensaje, setMensaje] = useState('');

    const incrementar = () => {
        setContador(prev => prev + 1);
        setMensaje(`Has clickeado ${contador + 1} veces`);
    };

    return (
        <div className="contador-app">
            <h2>Contador Interactivo</h2>
            <p className="numero">{contador}</p>
            <button
                onClick={incrementar}
                className="btn-primary"
            >
                Incrementar
            </button>
            {mensaje && <p className="mensaje">{mensaje}</p>}
        </div>
    );
}
export default Counter;