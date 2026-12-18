
import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

function ProductChart() {
    const canvasRef = useRef(null);

    useEffect(() => {
        // let chart;

        const getProducts = async () => {
            const response = await fetch(
                "https://dummyjson.com/products?limit=7"
            );


            const result = await response.json();

            let a = new Chart(canvasRef.current, {
                type: "line",

                data: {
                    labels: result.products.map(
                        (product) => product.title
                    ),

                    datasets: [
                        {
                            label: "Product Price ($)",
                            data: result.products.map(
                                (product) => product.price
                            ),
                            backgroundColor: "skyblue"
                        }
                    ]
                },

                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    },
                    plugins: {
                        title: {
                            display: true,
                            text: "Product Price Chart"
                        }
                    }
                }
            });
            console.log(a);

        };
        getProducts();

        // return () => {
        //     chart?.destroy();
        // };
    }, []);

    return (
        <div style={{ width: "800px", maxWidth: "100%" }}>
            <h2>Product Dashboard</h2>
            <canvas ref={canvasRef}></canvas>
        </div>
    );
}

export default ProductChart;
