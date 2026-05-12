import { useAtom } from "jotai";
import { countAtom } from "./store/countAtom";

function App() {
  const [count, setCount] = useAtom(countAtom);

  return (
    <div className="p-10 background-blue">
      <h1 className="text-3xl mb-4">{count}</h1>

      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Increment
      </button>
    </div>
  );
}

export default App;