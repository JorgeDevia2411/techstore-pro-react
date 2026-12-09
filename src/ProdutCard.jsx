function ProductCard(props) {
    return (
<div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white">
    <img src={props.image} />
    <h3 className="font-bold text-lg">{props.name}</h3>
    <p className="text-texto-dim text-sm">{props.description}</p>
    <p className="text-verde font-extrabold">{props.price}</p>
  </div>
    )
}

  export default ProductCard;
