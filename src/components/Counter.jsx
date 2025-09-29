  import  { useState, useCallback } from "react";

  //Componente Filho
  function ShowCount({ onShow }) {
    console.log("Renderizou ShowCount");
    return (
      <button onClick={onShow}>
        Mostrar valor no console
      </button>
    );
  }

  //Componente Principal (Counter)
  export default function Counter() {
    const [count, setCount] = useState(0);

    //Implanta o contador
    const increment = () => {
      setCount((prev) => prev + 1);
    };

    //Função memorizada com useCallback
    const showValue = useCallback(() => {
      console.log("O valor atual é:", count);
    }, [count]);

    return (
      <div>
        <h1>Contador: {count}</h1>
        <button onClick={increment}>Incrementar</button>

        {/* Repasse da função memorizada para o componente filho */}
        <ShowCount onShow={showValue} />
      </div>
    );
  }
