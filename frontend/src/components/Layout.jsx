import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';

export default function Layout({ children }) {
  return (
    <div className="bg-background text-on-surface font-body-md text-body-md min-h-screen flex">
      <Sidebar />
      <TopNav />
      {/* Main Content Canvas */}
      <main className="md:ml-sidebar-width min-h-screen pt-[100px] pb-24 px-4 md:px-container-padding flex flex-col gap-12 w-full max-w-[1600px] mx-auto">
        {children}
      </main>
    </div>
  );
}
