import { useState } from "react"

export function SmartCounter() {
  const [count, setCount] = useState(0)
  return (
    <>
      <section id="center">
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <div>
          {count}
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Sumar  +1
        </button>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => Math.max(0, count - 1))}
        >
          Disminuir -1
        </button>
        <button
          type="button"
          className="counter"
          onClick={() => setCount(0)}
        >
          Reiniciar 0
        </button>

        {count >= 10 && (
          <p style={{ color: 'orange', fontWeight: 'bold' }}>
             ¡Has llegado a {count}! El contador está muy alto.
          </p>
        )}

  
      </section>
    </>)
}

export default SmartCounter