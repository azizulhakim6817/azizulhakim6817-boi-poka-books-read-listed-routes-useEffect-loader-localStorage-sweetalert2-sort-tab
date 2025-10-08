import { Outlet } from "react-router";
import Navbar from "../../layout/Navbar";
import Footer from "../../layout/Footer";

const Root = () => {
  return (
    <div className="mx-4 lg:mx-30">
      <Navbar />
      <main className="min-h-[calc(100vh-250px)]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Root;
