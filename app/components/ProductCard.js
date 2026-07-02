export default function ProductCard({ image, title, price }) {
return (

<div className="border rounded shadow-lg hover:shadow-xl transition-
shadow duration-300 p-4">

<img
src={image}
alt={title}
className="h-40 w-full object-cover rounded"
/>
<h3 className="mt-4 text-lg font-bold">{title}</h3>
<p className="text-primary font-semibold">${price}</p>
</div>
);
}
