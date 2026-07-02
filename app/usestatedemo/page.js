'use client'
import { useState } from 'react';
import ActiveBouton from '../components/ActiveBouton';

export default function UseStateDemo() {
  // 1. Basic number state
  const [count, setCount] = useState(0);

  // 2. String state
  const [name, setName] = useState('');

  // 3. Object state : Initial user object
  const [user, setUser] = useState({
    username: 'Mohamed',
    useremail: 'mohamed@example.com',
    userage: 30
  });

  // 4. Array state
  const [todos, setTodos] = useState([]);

  // 5. Fonctions de mise à jour (doivent être à l'intérieur du composant)
  const incrementCount = () => {
    // Recommandé pour mettre à jour basé sur l'état précédent
    setCount(prevCount => prevCount + 1);
  };

  const updateUser = () => {
    setUser(prevUser => ({
      ...prevUser, // Copie toutes les propriétés existantes
      username: 'newUsername' // Écrase uniquement le username
    }));
  };

  const addTodo = () => {
    setTodos(prevTodos => [...prevTodos, `Todo ${prevTodos.length + 1}`]);
  };

  // 6. Le rendu (JSX)
  return (
    <div className="w-full max-w-md mx-auto p-4">
      <header>
        <h2 className="text-xl font-bold text-center m-4">useState Hook Demonstration</h2>
      </header>

      <main className="space-y-4">
        <div className="bg-white text-black p-4 rounded-md border border-gray-300 shadow-sm">
          
          {/* Number State */}
          <div className="mb-6">
            <p className="text-lg font-bold">Count: {count}</p>
            <button 
              className="bg-green-500 text-white p-2 rounded-md mt-2 hover:bg-green-600 transition"
              onClick={incrementCount}
            >
              Increment
            </button>
          </div>
<ActiveBouton/>
          <hr className="my-4" />

          {/* String State */}
          <div className="mb-6">
            <input
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mb-2 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <p>Hello, <span className="font-semibold">{name || 'Guest'}</span></p>
          </div>

          <hr className="my-4" />

          {/* Object State */}
          <div className="mb-6">
            <button
              onClick={updateUser}
              className="bg-blue-500 text-white p-2 rounded-md mb-2 hover:bg-blue-600 transition"
            >
              Update Username
            </button>
            <div className="text-sm">
              <p>User name: <span className="font-bold">{user.username}</span></p>
              <p>User email: <span className="font-bold">{user.useremail}</span></p>
              <p>User age: <span className="font-bold">{user.userage}</span></p>
            </div>
          </div>

          <hr className="my-4" />

          {/* Array State */}
          <div>
            <button 
              onClick={addTodo} 
              className="bg-orange-500 text-white p-2 rounded-md mb-2 hover:bg-orange-600 transition"
            >
              Add Todo
            </button>
            <ul className="list-disc pl-5">
              {todos.map((todo, index) => (
                <li key={index} className="text-gray-700">{todo}</li>
              ))}
            </ul>
          </div>

        </div>
      </main>
    </div>
  );
} 