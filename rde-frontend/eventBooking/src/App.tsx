import React, { createContext, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import LogIn from './pages/LogIn/LogIn';
import Home from './pages/Home/Home';
import AdminHome from './pages/Admin/AdminHome';
import 'bootstrap/dist/css/bootstrap.min.css';
import Register from './pages/Register/Register';
import RegisterHeadquarter from './pages/Headquarter/RegisterHeadquarter';
import RegisterCampus from './pages/Campus/RegisterCampus';
import RegisterPlace from './pages/Places/RegisterPlace';
import CreateEvent from './pages/CreateEvent/CreateEvent';
import DisplayCreatedEvents from './pages/Event/DisplayCreatedEvents';
import LoginAdmin from './pages/LoginAdmin/LoginAdmin';
import UsersManagement from './pages/Admin/UsersManagement';
import RegisterAdmin from './pages/RegisterAdmin/RegisterAdmin';
import '/public/App.css';
import DisplayBookedEvents from './pages/Event/DisplayBookedEvents';

// Global Context for searching events
export const SearchContext = createContext<{
	searchTerm: string;
	setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
	searchDate: string | null;
	setSearchDate: React.Dispatch<React.SetStateAction<string | null>>;
}>({
	searchTerm: '',
	setSearchTerm: () => {},
	searchDate: null,
	setSearchDate: () => {},
});

const App: React.FC = () => {
	const [searchTerm, setSearchTerm] = useState<string>('');
	const [searchDate, setSearchDate] = useState<string | null>(null);

	const routes = () => {
		return (
			<Routes>
				<Route path='/' element={<LogIn />} />
				<Route path='/AdminLogin' element={<LoginAdmin />} />
				<Route path='/Home/*' element={<Home />} />
				<Route path='/Register' element={<Register />} />
				<Route path='/CreateEvent' element={<CreateEvent />} />
				<Route path='/AdminHome/*' element={<AdminHome />} />
				<Route path='/RegisterHq' element={<RegisterHeadquarter />} />
				<Route path='/RegisterCampus' element={<RegisterCampus />} />
				<Route path='/RegisterPlace' element={<RegisterPlace />} />
				<Route path='/ManageUsers' element={<UsersManagement />} />
				<Route path='/RegisterAdmin' element={<RegisterAdmin />} />
				<Route path='/CreatedEvents/*' element={<DisplayCreatedEvents />} />
				<Route path='/BookedEvents/*' element={<DisplayBookedEvents />} />
			</Routes>
		);
	};

	return (
		<SearchContext.Provider
			value={{ searchTerm, setSearchTerm, searchDate, setSearchDate }}
		>
			<BrowserRouter>{routes()}</BrowserRouter>
		</SearchContext.Provider>
	);
};

export default App;
