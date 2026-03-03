
function ItemsDisplay({ items }) {
  const displayItem = (item) => {
    return (
      <tr key={item.id}>
        <th scope="row">{item.id}</th>
        <td>{item.name}</td>
        <td>{item.price}</td>
        <td>{item.type}</td>
        <td>{item.brand}</td>
      </tr>
    );
  }
  return (
    <div className="container">
      <div className="row">
        <h2>ITEMS</h2>
      </div>
      <div className="row">
        <table className="table table-striped">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Name</th>
              <th scope="col">Price</th>
              <th scope="col">Type</th>
              <th scope="col">Brand</th>
            </tr>
          </thead>
          <tbody>
            {items.map(displayItem)}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ItemsDisplay;