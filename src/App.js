// import './App.css';
import { useState, useEffect } from "react";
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

  const deleteItem = async (item) => {
    const items = inventoryItems.items;
    const requestOptions = {
      method: "DELETE"
    };
    let response = await fetch(`http://localhost:3001/items/${item.id}`, requestOptions);
    if (response.ok) {
      fetchInventory();
    } else {
      console.log("Failed to delete item from inventory.");
    }
  }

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

  useEffect(() => {
    console.log("Use effect hook rendered.");

    return () => {console.log("useEffect cleanup before next render.");}
  }, [inventoryItems]);

  const fetchInventory = async () => {
    try {
      let response = await fetch("http://localhost:3001/items");
      let dbItems = await response.json();
      setInventoryItems({ items: dbItems});
    } catch (error) {
      console.log("Failed to fetch items:\n", error);
    }
  }

  useEffect(() => {
    fetchInventory();
  }, []);

  return (
    <div className="container">
      <div className="row mt-3">
        <SearchBar callback={updateSearchData} />
      </div>
      <div className="row mt-3">
        <AddItem callback={updateInventory}/>
      </div>
      <div className="row mt-3">
        <ItemsDisplay items={filterData(inventoryItems["items"])} itemDeleteCallback={deleteItem} />
      </div>
    </div>
  );
}


export default App;
