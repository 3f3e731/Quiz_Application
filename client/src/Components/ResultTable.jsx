import React, { useEffect, useState } from 'react';
import { getServerData } from '../helper/helper';

export default function ResultTable() {

    const [data, setData] = useState([]);

    useEffect(() => {

        const fetchData = async () => {
            const res = await getServerData(
                `${import.meta.env.VITE_SERVER_HOSTNAME}/api/result`
            );
            console.log("Backend Data:", res);
            setData(res);
        };

        fetchData();

    }, []); // ✅ VERY IMPORTANT

    return (
        <div>
            <table>
                <thead className='table-header'>
                    <tr className='table-row'>
                        <th>Name</th>
                        <th>Attempts</th>
                        <th>Earn Points</th>
                        <th>Result</th>
                    </tr>
                </thead>

                <tbody>

                    {data.length === 0 && (
                        <tr>
                            <td colSpan="4">No Data Found!</td>
                        </tr>
                    )}

                    {data.map((v, i) => (
                        <tr className='table-body' key={i}>
                            <td>{v?.username}</td>
                            <td>{v?.attempts}</td>
                            <td>{v?.points}</td>
                            <td>{v?.achieved}</td>
                        </tr>
                    ))}

                </tbody>
            </table>
        </div>
    );
}