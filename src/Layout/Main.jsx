import { Outlet } from 'react-router-dom';
import Footer from '../Pages/Shared/Footer/Footer';
import NavbarDemo from '../Pages/Shared/Navbar/Navbar';

const Main = () => {
    return (
        <div>
            <NavbarDemo></NavbarDemo>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Main;