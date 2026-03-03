// import './App.css';
import { useState } from "react";
import SearchBar from "./SearchBar";
import AddItem from "./AddItem";
import ItemsDisplay from "./ItemsDisplay";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [searchData, setSearchData] = useState({});
  const [inventoryItems, setInventoryItems] = useState({ items: []});
  // const [filteredDataset, setFilteredData] = useState([]);

  const updateSearchData = (params) => {
    setSearchData(params);
  };

  const updateInventory = async (item) => {

    let currentState = inventoryItems.items;
    // item.id = currentState.length + 1;

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(item)
    };

    let response = await fetch("http://localhost:3001/items", requestOptions);
    let responseJson = await response.json();
    currentState.push(responseJson);
    setInventoryItems({items: currentState});
    console.log(inventoryItems);
  };

  const filterData = (data) => {
    // If no search name is provided, show everything
    if (!searchData.name && !searchData.price && !searchData.brand && !searchData.type) {
      return data;
    }

    return data.filter((item) => {
      // Check Name
      if (searchData.name && item.name !== searchData.name) return false;
      
      // Check Price (Ensures item price is less than or equal to search max)
      if (Number(searchData.price) > 0 && Number(item.price) > Number(searchData.price)) return false;
      
      // Check Brand
      if (searchData.brand && item.brand !== searchData.brand) return false;
      
      // Check Type
      if (searchData.type && item.type !== searchData.type) return false;

      return true; // Item passed all active filters
    });
  }
  return (
    <div className="container">
      <div className="row mt-3">
        <SearchBar callback={updateSearchData} />
      </div>
      <div className="row mt-3">
        <AddItem callback={updateInventory}/>
      </div>
      <div className="row mt-3">
        <ItemsDisplay items={filterData(inventoryItems["items"])} />
      </div>
    </div>
  );
}


export default App;
