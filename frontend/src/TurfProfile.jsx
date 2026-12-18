
import { useEffect, useState } from 'react';
import './TurfProfile.css';

export default function TurfProfile() {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('http://localhost:5000/api/turfs/1')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Could not load turf information');
                }
                return response.json();
            })
            .then(result => setData(result))
            .catch(err => setError(err.message));
    }, []);

    if (error) return <p>{error}</p>;
    if (!data) return <p>Loading turf profile...</p>;

    const { turf, sports, hours } = data;

    return (
        <div className="turf-container">
            <div className="turf-header">
                <h1>{turf.Name}</h1>
                <p>{turf.Location}</p>
            </div>

            <section className="turf-card">
                <h2>Turf Information</h2>
                <p>Surface Type: <strong>{turf.Surface_type}</strong></p>
                <p>Hourly Rate: <strong>৳{turf.Hourly_rate}</strong></p>
            </section>

            <section className="turf-card">
                <h2>Available Sports</h2>
                <div className="sport-list">
                    {sports.map((sport, index) => (
                        <span className="sport-tag" key={index}>
                            {sport.Sport_type}
                        </span>
                    ))}
                </div>
            </section>

            <section className="turf-card">
                <h2>Operating Hours</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Day</th>
                            <th>Opening Time</th>
                            <th>Closing Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {hours.map((hour, index) => (
                            <tr key={index}>
                                <td>{hour.Day}</td>
                                <td>{hour.Open_time}</td>
                                <td>{hour.Close_time}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </div>
    );
}
