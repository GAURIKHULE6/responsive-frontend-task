
function Container5() {
  const handleA = () => alert("Button A: Data Saved Successfully!");
  const handleB = () => alert("Button B: Settings Updated!");

  return (
    <div className="box">
      <h3>Quick Actions</h3>

      <div className="action-buttons">
        <button onClick={handleA}>Button A</button>
        <button onClick={handleB}>Button B</button>
      </div>
    </div>
  );
}

export default Container5;
