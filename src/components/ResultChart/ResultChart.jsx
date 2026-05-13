
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const resData=[
  {
    "id": 1,
    "name": "Rahim Ahmed",
    "physics": 78,
    "chemistry": 85,
    "biology": 82
  },
  {
    "id": 2,
    "name": "Nusrat Jahan",
    "physics": 92,
    "chemistry": 88,
    "biology": 90
  },
  {
    "id": 3,
    "name": "Arif Hossain",
    "physics": 65,
    "chemistry": 70,
    "biology": 68
  },
  {
    "id": 4,
    "name": "Mehedi Hasan",
    "physics": 55,
    "chemistry": 60,
    "biology": 58
  },
  {
    "id": 5,
    "name": "Sabrina Akter",
    "physics": 88,
    "chemistry": 91,
    "biology": 86
  }
]

const ResultChart = () => {
    return (
        <div>
            <LineChart width={500} height={300} data={resData}>
                <XAxis dataKey= "name"></XAxis>
                <YAxis></YAxis>

                <Line dataKey="physics" stroke='orange'></Line>
                <Line dataKey="biology" stroke='blue'></Line>
                <Line dataKey="chemistry" stroke='red'></Line>
            </LineChart>
        </div>
    );
};

export default ResultChart;