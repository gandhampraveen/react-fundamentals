export const ProductList = () => {
  const products = [
    { id: 1, name: "laptop", price: 999 },
    { id: 2, name: "phone", price: 399 },
  ];

  return (
    <div>
      <h2>Our Products</h2>

      {products.filter((product)=>{return product.price>500;}).map((product) => (
        <div>
          <h3>{product.name}</h3>
          <p>Price: ${product.price}</p>
        </div>
      ))}
    </div>
  );
};