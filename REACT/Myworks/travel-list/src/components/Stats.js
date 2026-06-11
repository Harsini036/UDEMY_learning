export default function Stats({ numItems, packedItemsNo }) {
  if (numItems === 0)
    return <p className="stats">Start adding to the packing list🚀</p>;
  const percentage = Math.round((packedItemsNo / numItems) * 100);
  return (
    <footer className="stats">
      <em>
        {percentage === 100 ? (
          "You got everything! Ready to go 🛫🚋"
        ) : (
          <div>
            You have {numItems} items on your list, and you have already packed{" "}
            {packedItemsNo}
            {" -> " + percentage}%✅
          </div>
        )}
      </em>
    </footer>
  );
}
