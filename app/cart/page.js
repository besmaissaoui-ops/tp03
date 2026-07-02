"use client";
import { useState } from 'react';
const initialCart = [
{ id: 1, title: 'Produit 1', price: 25, quantity: 1 },
{ id: 2, title: 'Produit 2', price: 40, quantity: 2 },
];
export default function Cart() {
const [cart, setCart] = useState(initialCart);
const handleRemove = (id) => {
//met à jour l’état en filtrant les articles qui ne correspondent pas à l’identifiant donné.
setCart(cart.filter((item) => item.id !== id));
};
return (
<div className="p-4">
<h1 className="text-center text-3xl font-bold mb-8">Votre Panier</h1>
<div className="bg-white shadow rounded p-4 divide-y">
{cart.map((item) => (
    <div key={item.id} className="flex justify-between items-center py-4">
<div>
<h2 className="text-lg font-semibold">{item.title}</h2>
<p className="text-gray-500">Quantité : {item.quantity}</p>
</div>
<div className="flex items-center space-x-4">
<p className="text-primary font-bold">${item.price}</p>
<button onClick={() => handleRemove(item.id)}className="text-red-500
hover:underline">Supprimer</button>
</div>
</div>
))}
</div>
{cart.length === 0 && (
<p className="text-center text-gray-500 mt-8">Votre panier est vide.</p>)}
</div>
);
}
