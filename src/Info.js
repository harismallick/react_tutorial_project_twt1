
function Info() {
  const title = "Inventory Management System";
  const showTitle = true;
  if (showTitle) {
    return (
      <>
        <h1>{title}</h1>
        <p>This is a simple inventory management system built with React.</p>
      </>
    );
  } else {
    return (
      <>
        <p>Title is hidden.</p>
      </>
    );
  }
}

export default Info;