export default function SalaryChart({ data }) {

    if (!data || data.length === 0) return null;

    const chartHeight = 300;
    const chartWidth = 600;

    const maxSalary = Math.max(...data.map((d) => Number(d.salary)));

    return (
        <svg width={chartWidth} height={chartHeight} className="border">

            {data.slice(0, 10).map((emp, index) => {

                const barHeight =
                    (Number(emp.salary) / maxSalary) * 200;

                const x = index * 50 + 40;
                const y = chartHeight - barHeight - 40;

                return (
                    <g key={index}>

                        <rect
                            x={x}
                            y={y}
                            width="30"
                            height={barHeight}
                            fill="#3b82f6"
                        />

                        <text
                            x={x}
                            y={chartHeight - 20}
                            fontSize="10"
                        >
                            {emp.city}
                        </text>

                    </g>
                );
            })}
        </svg>
    );
}