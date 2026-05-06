import { useEffect, useState } from "react";
import "./App.css";
import Card from "./components/Card";

function App() {
  const [proData, setProData] = useState([]);
  const [count, setCount] = useState(1);
  const [loading, setLoading] = useState(false);

  // Fetch data
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        let response = await fetch(
          `https://api.freeapi.app/api/v1/public/randomproducts?page=${count}&limit=12`,
        );
        let data = await response.json();

        if (data?.data?.data) {
          // 👇 append instead of replace
          setProData((prev) => [...prev, ...data.data.data]);
        }
      } catch (err) {
        console.log(err);
      }
      setLoading(false);
    }
    fetchData();
  }, [count]);

  // Scroll handler
  useEffect(() => {
    function handleScroll() {
      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100;

      if (bottom && !loading && count < 30) {
        setCount((prev) => prev + 1);
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  return (
    <>
      <h3 className="text-center text-xl font-bold my-4">Product List</h3>

      <Card data={proData} />

      {loading && <h3 className="text-center pb-6">Loading more...</h3>}
    </>
  );
}

export default App;
