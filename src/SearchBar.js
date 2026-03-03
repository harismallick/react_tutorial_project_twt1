import { useState } from "react";

/*
Example object model for an inventory item:

inventoryItem = {
  name:
  price:
  type:
  brand:
}
*/

function SearchBar( { callback }) {

  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [type, setType] = useState("");
  const [brand, setBrand] = useState("");

  const SearchButtonClickHandler = () => {
    callback({
      name: name,
      price: price,
      type: type,
      brand: brand
    });
  };

  return (
    <div className="container">
      <div className="row">
        <h2>Search for an item</h2>
      </div>
      <div className="row">
        <div className="col">
          <label htmlFor="name-field">Name:</label>
          <input className="form-control" type="text" id="name-field" value={name} onChange={(e) => setName(e.target.value)}/>
        </div>
        <div className="col">
          <label htmlFor="price-field">Max Price:</label>
          <input className="form-control" type="number" id="price-field" value={price} onChange={(e) => setPrice(e.target.value)}/>
        </div>
        <div className="col">
          <label htmlFor="type-field">Type:</label>
          <input className="form-control" type="text" id="type-field" value={type} onChange={(e) => setType(e.target.value)}/>
        </div>
        <div className="col">
          <label htmlFor="brand-field">Brand:</label>
          <input className="form-control" type="text" id="brand-field" value={brand} onChange={(e) => setBrand(e.target.value)}/>
        </div>
      </div>
      <div className="row mt-3">
        <div className="col-4" />
          <button className="col-4 btn btn-primary" type="button"onClick={SearchButtonClickHandler}>Search</button>
      </div>
    </div>
  );
}

export default SearchBar;