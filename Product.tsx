import axios from "axios";
import { useEffect, useState } from "react";

// Expected fields returned by the sample post endpoint.
interface ProductData {
  id: number;
  title: string;
  body: string;
}

export default function Product() {
  // Null means the request has not returned a post yet.
  const [product, setProduct] = useState<ProductData | null>(null);

  // Fetch the sample post once when this component is first displayed.
  useEffect(() => {
    const getProduct = async () => {
      // Axios requests one post from the JSONPlaceholder practice API.
      const response = await axios.get<ProductData>(
        "https://jsonplaceholder.typicode.com/posts/1",
        {
          params: { populate: "*" },
        }
      );
      // Save the response so React renders the post details.
      setProduct(response.data);
    };

    getProduct();
    // The empty dependency array runs this request when the component first mounts.
  }, []);

  // Show a loading message until the request fills the product state.
  if (!product) return <h2>Loading product...</h2>;

  return (
    <article>
      <h3>{product.title}</h3>
      <p>{product.body}</p>
    </article>
  );
}
