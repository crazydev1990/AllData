import { useQuery } from "@tanstack/react-query";

function Fetching() {

    // const [product, setProduct] = useState([])
    // const products = async () => {
    //     const res = await fetch('https://dummyjson.com/products')
    //     const data = await res.json()
    //     console.log(data);
    //     setProduct(data.products)


    // }
    // useEffect(() => {
    //     products()
    // }, [])


    const { data, isPending, isError } = useQuery({
        queryFn: async () => {
            const response = await fetch(
                "https://dummyjson.com/products"
            );

            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }

            return response.json();
        },
    });

    if (isPending) return <h2>Loading...</h2>;

    if (isError) return <h2>Something went wrong!</h2>;

    return (

        <div>
            <h1>Products</h1>

            {data.products.map((product) => (
                <p key={product.id}>
                    {product.title} - ${product.price}
                </p>
            ))}
        </div>
    );
}

export default Fetching;