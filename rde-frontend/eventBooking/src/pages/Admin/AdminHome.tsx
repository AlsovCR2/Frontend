import { useContext } from 'react';
import PrivateNavBar from '../../components/PrivateNavBar';
import EventsApproval from '../Admin/EventsApproval';
import { Routes, Route } from 'react-router-dom';
import { SearchContext } from '../../App';

function Home() {
	const { searchTerm } = useContext(SearchContext);

	return (
		<>
			<PrivateNavBar />
			<Routes>
				<Route path='/*' element={<EventsApproval searchTerm={searchTerm} />} />
			</Routes>
		</>
	);
}

export default Home;
