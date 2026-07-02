import { useState } from 'react';
export default function ClientList() {
    const villeSelected = (e) => {
        setVille(e.target.value);
        setFilteredClients(clients.filter(client => client.ville === e.target.value));
    }
    const [ville, setVille] = useState('');
 

// Déclaration de l'état initial des clients
const [clients, setClients] = useState([
{ nom: 'HZAMI', prenom: 'Mohamed', ville: 'MARSA' },
{ nom: 'AYEDI', prenom: 'Sami', ville: 'Tunis' },
{ nom: 'BENAMOR', prenom: 'Olfa', ville: 'MARSA' },
{ nom: 'BENAMOR', prenom: 'Olfa', ville: 'Siliana' },
{ nom: 'BENAMOR', prenom: 'Olfa', ville: 'Bizerte' }
]);
const [filteredClients, setFilteredClients] = useState(clients);
const villesUniques = [...new Set(clients.map(client => client.ville))];
<p>Ville sélectionnée : {ville}</p>
 return (

<div className="p-4">
 
<select
className="mb-4 p-2 border border-gray-300 rounded-md"
onChange={villeSelected}
>
<option value="">Sélectionnez une ville</option>

{villesUniques.map((ville, index) => (
<option key={index} value={ville}>
{ville}
</option>
))}
</select>

   
<h1 className="text-xl font-bold">Liste des clients</h1>
<ul className="list-disc pl-5">
   
{
    filteredClients.length === 0 ? (
clients.map((client, index) => (
<li key={index} className="mb-2">
{client.prenom} {client.nom}, {client.ville}
</li>
))
    ):(
filteredClients.map((client, index) => (
<li key={index} className="mb-2">
{client.prenom} {client.nom}, {client.ville}
</li>
))
    )
}
</ul>
</div>
);}