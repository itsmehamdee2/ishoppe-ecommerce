import { useEffect, useState } from "react";
import axios from "axios";
import { Spinner } from "flowbite-react";

const Products = () => {
  const [getPost, setGetPost] = useState([]);

  //   {Search method }

  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await axios.get("https://fakestoreapi.com/products");
        setGetPost(response.data);
        setFiltered(response.data);
      } catch (err) {
        setError("Failed to fetch data, PLease Try again");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    const lowerSearch = search.toLowerCase();
    const results = getPost.filter(
      (post) =>
        post.title.toLowerCase().includes(lowerSearch) ||
        post.description.toLowerCase().includes(lowerSearch)
    );
    setFiltered(results);
  }, [search, getPost]);

  if (loading)
    return (
      <div className="h-screen w-screen flex items-center justify-center text-4xl">
        <Spinner size="xl" />
        <p className="uppercase">Loading...</p>
      </div>
    );
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <section
      id="products"
      className="bg-transparent  overflow-hidden  w-full h-full"
    >
      <div className="p-20 flex flex-col justify-center items-center">
        <input
          className="w-70 h-7 shadow-[0_0_10px_black] outline-none rounded bg-white p-4 "
          type="text"
          placeholder="Search Products..."
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex flex-row gap-5 pt-10">
          <button className="uppercase hover:scale-105 hover:bg-gray-200 duration-300 transition-all shadow-[0_0_10px_gray] p-2 w-auto text-lg rounded-xl">
            Mens
          </button>
          <button className="uppercase  hover:scale-105 hover:bg-gray-200 duration-300 transition-all shadow-[0_0_10px_gray] p-2 w-auto text-lg rounded-xl">
            Jewelry
          </button>
          <button className="uppercase  hover:scale-105 hover:bg-gray-200 duration-300 transition-all shadow-[0_0_10px_gray] p-2 w-auto text-lg rounded-xl">
            Womens
          </button>
          <button className="uppercase  hover:scale-105 hover:bg-gray-200 duration-300 transition-all shadow-[0_0_10px_gray] p-2 w-auto text-lg rounded-xl">
            Electronics
          </button>
        </div>
      </div>

      <div className=" grid grid-cols-1   gap-x-10 p-5  lg:grid-cols-4 md:grid-cols-1 ">
        {filtered.length > 0 ? (
          filtered.map((post, id) => (
            <div
              key={post.id}
              className="hover:scale-105 duration-300 transition-all"
            >
              <div className="text-white border h-90 relative rounded-t-3xl w-auto object-cover shadow-[0_0_10px_black] bg-white/10 container    flex flex-col justify-center items-center text-sm">
                <img
                  src={post.image}
                  className="  border-black h-110 object-cover p-15"
                />
                <button className="absolute shadow-[0_0_10px_black] p-1.5 bg-transparent bg-linear-to-r from-white via-gray-300 to-white rounded-2xl -top-3 text-black uppercase">
                  {post.category}
                </button>
              </div>
              <div>
                <div className="text-white h-60 relative rounded-b-2xl w-auto overflow-hidden object-cover shadow-[0_0_5px_black] bg-transparent bg-linear-to-r from-white via-gray-300 to-white  container mb-10  ">
                  {" "}
                  <h1 className="text-md px-2 py-2 shadow-[0_0_5px_black] bg-stone-200  uppercase text-black text-center overflow-hidden">
                    {post.title}
                  </h1>
                  <h1 className="text-lg font-bold px-3  text-black block pt-3 text-right">
                    ${post.price}
                  </h1>
                  <h1 className="text-sm line-clamp-5  px-3 text-justify font-extralight text-black overflow-hidden py-2">
                    {post.description}
                  </h1>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex justify-center w-screen h-screen">
            <p className="text-8xl text-black">No match found</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
