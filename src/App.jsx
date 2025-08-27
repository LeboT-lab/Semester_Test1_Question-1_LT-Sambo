import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSeacrhQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      } catch(error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() =>{
    if(searchQuery.trim() === ''){
      setFilteredProducts(products);
    } else {
      const filteredItems = products.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filteredItems);
    }
  }, [searchQuery, products]);

  const handelSearchChange = (e) => {
    setSeacrhQuery(e.target.value);
  };

  if(error){
    return(
      <div className='Error'>
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className='web-app'>
      <h1>Store Product Catalog</h1>
      <div className='search'>
        <input type="text"
        placeholder='search item name'
        value={searchQuery}
        onChange={handelSearchChange}
        />
        {searchQuery && (<button onClick={handelSearchChange} className='clear'>Clear</button>)}
      </div>

      {filteredProducts.length === 0 ? (
        <p className='noResult'>Your search product was not found in our catalog</p>
      ) : (
        <div className="products">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product_card">
              <img src={product.image} alt={product.title} />
              <div className="product_info">
                <h3>{product.title}</h3>
                <p className="price">${product.price.toFixed(3)}</p>
                <p className="category">{product.category}</p>
                <p className="description">
                  {product.description.length > 150
                    ? `${product.description.substring(0, 100)}...`
                    : product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App
