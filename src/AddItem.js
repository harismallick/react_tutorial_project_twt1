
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

function AddItem( { callback }) {

  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [type, setType] = useState("");
  const [brand, setBrand] = useState("");

  const AddItemClickHandler = () => {
    if (!name || price == 0 || !brand) {
      return;
    }

    callback({
      name: name,
      price: price,
      type: type,
      brand: brand
    });

    // Reset state of input fields:
    setName("");
    setPrice(0);
    setType("");
    setBrand("");
  };

  return (
    <div className="container">
      <h2 className="row">Add an item to the inventory</h2>
      <div className="row">
        <label htmlFor="name-field">Name:</label>
        <input className="form-control" type="text" id="name-field" value={name} onChange={(e) => setName(e.target.value)}/>
        <label htmlFor="price-field">Max Price:</label>
        <input className="form-control" type="number" id="price-field" value={price} onChange={(e) => setPrice(e.target.value)}/>
        <label htmlFor="type-field">Type:</label>
        <input className="form-control" type="text" id="type-field" value={type} onChange={(e) => setType(e.target.value)}/>
        <label htmlFor="brand-field">Brand:</label>
        <input className="form-control" type="text" id="brand-field" value={brand} onChange={(e) => setBrand(e.target.value)}/>
      </div>
      <div className="row mt-3">
        <button className="btn btn-primary" type="button"onClick={AddItemClickHandler}>Add Item</button>
      </div>
    </div>
  );
}

export default AddItem;