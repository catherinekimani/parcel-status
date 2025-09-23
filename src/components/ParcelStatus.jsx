import { useState, useEffect } from "react";
import "../ParcelStatus.css"
export default function ParcelStatus() {
	// mock api
	const API_URL = "https://jsonplaceholder.typicode.com/todos/1";
	// state management
	const [parcelData, setParcelData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	// func to fetch parcel status data
	const fetchParcelStatus = async () => {
		setLoading(true);
		setError(null);

		try {
			const response = await fetch(API_URL);
			// check if the res is successful
			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}

			const todo = await response.json();

			const status = todo.completed ? "Delivered" : "In Transit";

			setParcelData({
				id: todo.id,
				status,
				updatedAt: new Date().toISOString()
			})
		} catch (err) {
			setError(err.message);
		} finally {
			setLoading(false)
		}
	};
	// fetch data on component mount
	useEffect(() => {
		fetchParcelStatus();
	}, []);
	// handle refresh
	const handleRefresh = () => {
		fetchParcelStatus();
	};
	return (
		<div className="container">
			<h2>Parcel Status</h2>
			{loading && <p>Loading...</p>}
			{error && (
				<>
					<p className="error">Error: {error}</p>
					<button onClick={handleRefresh}>Retry</button>
				</>
			)}
			{parcelData ? (
				<>
					<p>ID: #{parcelData.id}</p>
					<p>Status: <span className={String(parcelData.status || '').toLowerCase().replace(' ', '-')}>{parcelData.status}</span></p>
					<p>Last Updated: {new Date(parcelData.updatedAt).toLocaleTimeString()}</p>
					<button type="button" onClick={handleRefresh}>Refresh</button>
				</>
			):null}
		</div>
	)
}