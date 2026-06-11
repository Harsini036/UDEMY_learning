import Category from "./Category";

const categories = [
  {
    name: "Web Development",
    id: "web-design",
    category: "tech",
    img: "1.jpg",
  },
  {
    name: "Mobile Development",
    id: "mobile-design",
    category: "tech",
    img: "2.jpg",
  },
  {
    name: "Data Analytics",
    id: "Data",
    category: "tech",
    img: "3.jpg",
  },
  {
    name: "Soft Skills Development",
    id: "soft-skills",
    category: "non-tech",
    img: "4.jpg",
  },
  {
    name: "Music",
    id: "music",
    img: "5.jpg",
    category: "non-tech",
  },
  {
    name: "Marketing",
    id: "marketing",
    img: "6.jpg",
    category: "non-tech",
  },
];
function TopCategories() {
  return (
    <div className="top-categories">
      <h2>Top Categories</h2>
      <div className="inner">
        {categories.map((category) => (
          <Category
            category={category.category}
            name={category.name}
            img={category.img}
            id={category.id}
            key={category.id}
          />
        ))}
      </div>
    </div>
  );
}

export default TopCategories;
