import { useState } from "react";

function App() {
  const [response, setResponse] = useState("");
  const [input, setInput] = useState("");

  const getMessage = async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/hello`);
    const data = await res.json();
    setResponse(data.message);
  };

  const sendEcho = async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/echo`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: input }),
    });
    const data = await res.json();
    setResponse(JSON.stringify(data));
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl mb-4 font-bold">Fullstack Test App</h1>
      <button onClick={getMessage} className="m-2 p-2 bg-blue-500 text-white rounded">GET Test</button>
      <div className="mt-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type something..."
          className="border p-2 rounded mr-2"
        />
        <button onClick={sendEcho} className="p-2 bg-green-500 text-white rounded">POST Test</button>
      </div>
      <pre className="mt-4 text-left bg-gray-100 p-3 rounded">{response}</pre>
    </div>
  );
}

export default App;
