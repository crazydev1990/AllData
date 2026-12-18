// // import React from 'react'
// // import Chart from "chart.js/auto";
// // const ChartJs = () => {



// //     const labels = Utils.months({ count: 7 });
// //     const data = {
// //         labels: labels,
// //         datasets: [{
// //             label: 'My First Dataset',
// //             data: [65, 59, 80, 81, 56, 55, 40],
// //             backgroundColor: [
// //                 'rgba(255, 99, 132, 0.2)',
// //                 'rgba(255, 159, 64, 0.2)',
// //                 'rgba(255, 205, 86, 0.2)',
// //                 'rgba(75, 192, 192, 0.2)',
// //                 'rgba(54, 162, 235, 0.2)',
// //                 'rgba(153, 102, 255, 0.2)',
// //                 'rgba(201, 203, 207, 0.2)'
// //             ],
// //             borderColor: [
// //                 'rgb(255, 99, 132)',
// //                 'rgb(255, 159, 64)',
// //                 'rgb(255, 205, 86)',
// //                 'rgb(75, 192, 192)',
// //                 'rgb(54, 162, 235)',
// //                 'rgb(153, 102, 255)',
// //                 'rgb(201, 203, 207)'
// //             ],
// //             borderWidth: 1
// //         }]
// //     };


// //     return (
// //         <>
// //             <div style={{ width: "700px", maxWidth: "100%" }}>
// //                 <h2>Monthly Sales Chart</h2>
// //                 <Bar data={data} />
// //             </div>
// //         </>

// //     )
// // }

// // export default ChartJs

// import { useEffect, useRef } from "react";
// import Chart from "chart.js/auto";

// function ChartJs() {
//     const chartRef = useRef(null);

//     useEffect(() => {
//         new Chart(chartRef.current, {
//             type: "bar",
//             data: {
//                 labels: ["Jan", "Feb", "Mar", "Apr"],
//                 datasets: [
//                     {
//                         label: "Sales",
//                         data: [50, 80, 60, 90],
//                         backgroundColor: "skyblue"
//                     }
//                 ]
//             }
//         });
//     }, []);

//     return <canvas ref={chartRef}></canvas>;
// }

// export default ChartJs;

import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

const BarChart = () => {



    const canvasRef = useRef(null);
    console.log(canvasRef);
    const chartRef = useRef(null);
    console.log(chartRef);

    useEffect(() => {
        chartRef.current = new Chart(canvasRef.current, {
            type: "scatter",
            data: {
                labels: [
                    "January",
                    "February",
                    "March",
                    "April",
                    "May",
                    "June",
                    "July"
                ],
                datasets: [
                    {
                        label: "Monthly Sales",
                        data: [65, 59, 80, 81, 56, 55, 40],
                        backgroundColor: [
                            "pink",
                            "skyblue",
                            "orange",
                            "yellow",
                            "lightblue",
                            "purple",
                            "lightgray"
                        ],
                        borderWidth: 1
                    }
                ]


            },
            // , options: {
            //     responsive: true,
            //     scales: {
            //         y: {
            //             beginAtZero: true
            //         }
            //     }
            // }

            options: {
                responsive: true,

                maintainAspectRatio: true,

                plugins: {
                    title: {
                        display: true,
                        text: "Monthly Sales Report",
                        font: {
                            size: 20,
                        },
                        color: "red",
                    },

                    legend: {
                        display: true,
                        position: "top"
                    },

                    tooltip: {
                        enabled: true,
                        titleColor: "red",
                        bodyColor: "blue",
                        backgroundColor: "black"
                    }
                },

                scales: {
                    x: {
                        title: {
                            display: true,
                            text: "Months"
                        }
                    },

                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: "Sales"
                        }
                    }
                },

                animation: {
                    duration: 1000
                }
            }


        })

        return () => {
            chartRef.current?.destroy();
        };
    }, []);

    return (
        <div style={{ width: "700px", maxWidth: "100%" }}>
            <h2>Monthly Sales</h2>
            <canvas ref={canvasRef}></canvas>
        </div>
    );
};

export default BarChart;