import { Route, Routes } from 'react-router-dom';
import PublicNavBar from '../../components/PublicNavBar';
import DisplayEvents from '../Event/DisplayEvents';
import DisplayCreatedEvents from '../Event/DisplayCreatedEvents';
import { SearchContext } from '../../App';
import { useContext } from 'react';
import DisplayBookedEvents from '../Event/DisplayBookedEvents';

function Home() {
	const { searchTerm } = useContext(SearchContext);
	return (
		<>
			<PublicNavBar />
			<Routes>
				<Route path='/*' element={<DisplayEvents searchTerm={searchTerm} />} />
				<Route path='/createdEvents/*' element={<DisplayCreatedEvents />} />
				<Route path='/bookedEvents/*' element={<DisplayBookedEvents />} />
			</Routes>
		</>
	);
}

export default Home;
