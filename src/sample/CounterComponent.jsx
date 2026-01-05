//p238 カスタムフックのテスト
import { useState } from "react";

// カスタムフック
const useCounter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);
  const reset = () => setCount(0);

  return { count, increment, reset };
};

const CounterComponent = () => {
  const { count, increment, reset } = useCounter();

  return (
    <div>
      カスタムフックテスト
      <p>Count:{count}</p>
      <button onClick={increment} className="grow rounded-s border border-gray-300 p-2 bg-white">
        Increment
      </button>
      <button onClick={reset} className="grow rounded-s border border-gray-300 p-2 bg-white">
        Reset
      </button>
    </div>
  );
};

export default CounterComponent;
