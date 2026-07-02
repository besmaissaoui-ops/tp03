import ProductCard from '../components/ProductCard';
const products = [
{ id: 1, image: '/images/product1.jfif', title: 'papillon', price: 25 },
{ id: 2, image: '/images/product2.jfif', title: 'panda', price: 40 },
{ id: 3, image: '/images/product3.jfif', title: 'chiot', price: 60 },
];
export default function Products() {
return (
<div className="p-4">
<h1 className="text-center text-3xl font-bold mb-8">Produits</h1>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{products.map((product) => (
<ProductCard
key={product.id}
image={product.image}
title={product.title}
price={product.price}
/>
))}
</div>
</div>);
}