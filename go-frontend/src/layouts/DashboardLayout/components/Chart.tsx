import React from "react";
import ReactApexChart from "react-apexcharts";

const BarChart: React.FC = () => {
  const series = [
    {
      name: "Free",
      data: [500, 500, 500, 500, 500, 500, 500, 500, 500, 500, 500, 500],
    },
    {
      name: "pro",
      data: [600, 600, 600, 600, 600, 600, 600, 600, 600, 600, 600, 600],
    },
    {
      name: "Enterprise",
      data: [800, 800, 800, 800, 800, 800, 800, 800, 800, 800, 800, 800],
    },
  ];

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: "bar",
      height: 350,
      stacked: false,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "50%",
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
      ],
    },
    yaxis: {
      labels: {
        formatter: (val) => `$${val}`,
      },
      title: {
        text: "$ Amount",
      },
    },
    fill: {
      opacity: 1,
    },
    colors: ["#F87171", "#3B82F6", "#22C55E"],
    legend: {
      show: false,
    },
  };

  return (
    <div className="w-full">
      <ReactApexChart options={options} series={series} type="bar" height={350} />
    </div>
  );
};

export default BarChart;