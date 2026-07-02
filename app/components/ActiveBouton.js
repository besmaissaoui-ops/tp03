
'use client'; 
import React, { useState } from 'react';

export default function ActiveBouton() {
  const [isactive, setIsactive] = useState(false);

  return (
    <div>
      <button 
        className={`w-40 px-4 py-2 text-white font-semibold rounded transition-colors duration-300 ${
          isactive ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
        }`}
        onClick={() => setIsactive(!isactive)}
      >
        {isactive ? 'Activer' : 'Désactiver'}
      </button>
    </div>
  );
}



