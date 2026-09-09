import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = () => {

  return (

    <div className="min-h-screen bg-[#eef0f2] p-4">

      <div className="flex min-h-[calc(100vh-2rem)] gap-4">


        <Sidebar />


        <div className="flex min-h-[calc(100vh-2rem)] flex-1 flex-col overflow-hidden">


          <Navbar />


          <main className="flex-1 overflow-y-auto px-6 py-6">

            <Outlet />

          </main>


        </div>


      </div>

    </div>

  );

};

export default Layout;