function ProductDemo() {
  const products = [
    {
      image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef",
      name: "Laptop",
      price: 55000,
      brand: "Dell",
      category: "Laptop",
      storage: "512GB SSD",
      ram: "16GB",
      processor: "Intel Core i5",
      instock: "Yes",
      description: "Powerful and lightweight laptop for work and study",
    },

    {
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      name: "Smartphone",
      price: 25000,
      brand: "Samsung",
      category: "Mobile",
      storage: "128GB",
      ram: "8GB",
      display: "6.5 inch",
      instock: "Yes",
      description: "Modern smartphone with a high-resolution display",
    },

    {
      image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1",
      name: "Headphones",
      price: 3000,
      brand: "Sony",
      category: "Audio",
      connectivity: "Bluetooth",
      battery: "30 Hours",
      type: "Wireless",
      instock: "No",
      description: "Wireless headphones with clear sound quality",
    },

    {
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed",
      name: "Tablet",
      price: 18000,
      brand: "Lenovo",
      category: "Tablet",
      storage: "128GB",
      ram: "6GB",
      display: "10.1 inch",
      instock: "Yes",
      description: "Portable tablet with a large touchscreen display",
    },
  ];

  return (
    <>
      <h2 className="text-center">Display Product Data</h2>

      <div className="container mt-3">
        <div className="row">
          {products.length > 0 ? (
            products.map((product) => {
              return (
                <div className="col-md-3 mb-4" key={product.name}>
                  <div
                    className="card shadow-sm"
                    style={{
                      width: "100%",
                      height: "600px",
                    }}
                  >
                    <img
                      src={product.image}
                      className="card-img-top"
                      alt={product.name}
                      style={{
                        width: "100%",
                        height: "250px",
                      }}
                    />

                    <div className="card-body">
                      <h5 className="card-title">{product.name}</h5>

                      <p className="card-text">
                        Price : ₹{product.price}
                      </p>

                      <p className="card-text">
                        Brand : {product.brand}
                      </p>

                      <p className="card-text">
                        Category : {product.category}
                      </p>

                      <p className="card-text">
                        In Stock : {product.instock}
                      </p>

                      <p className="card-text">
                        Description : {product.description}
                      </p>

                      <a href="#" className="btn btn-primary">
                        Buy Now
                      </a>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <h1>Data Not Found</h1>
          )}
        </div>
      </div>
    </>
  );
}

export default ProductDemo;