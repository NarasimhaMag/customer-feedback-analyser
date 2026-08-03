export default function ResultTable({ data }) {

    return (

        <table>

            <thead>

            <tr>

                <th>Review</th>

                <th>Label</th>

                <th>Score</th>

                <th>Theme</th>

            </tr>

            </thead>

            <tbody>

            {data.map((item,index)=>(

                <tr key={index}>

                    <td>{item.review}</td>

                    <td>{item.label}</td>

                    <td>{item.score}</td>

                    <td>{item.theme}</td>

                </tr>

            ))}

            </tbody>

        </table>

    );

}