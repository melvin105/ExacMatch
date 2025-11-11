import React from 'react';
import { FiBell, FiMail, FiHelpCircle, FiSearch, FiPlus } from 'react-icons/fi';
import logo from '../assets/logo.svg';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-6 lg:px-8 py-4 bg-white border-b border-gray-200 shadow-sm">
      {/* Logo */}
      <div className="flex items-center shrink-0">
        <img src={logo} alt="ExacMatch" className="h-8 md:h-10 w-auto" />
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-2xl mx-4 md:mx-6 lg:mx-10 hidden sm:block">
        <div className="relative">
          <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search jobs, candidates, or companies..."
            className="w-full py-2.5 pl-11 pr-4 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all placeholder-gray-400"
          />
        </div>
      </div>

      {/* Mobile Search Icon */}
      <button className="sm:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors">
        <FiSearch className="w-5 h-5 text-gray-700" />
      </button>

      {/* Right Side Actions */}
      <div className="flex items-center gap-2 md:gap-4 shrink-0">
        {/* Notification Icon */}
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
          <FiBell className="w-5 h-5 text-gray-700" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Mail Icon */}
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative hidden sm:block">
          <FiMail className="w-5 h-5 text-gray-700" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full"></span>
        </button>

        {/* New User Button */}
        <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg hover:bg-brand-700 transition-colors shadow-sm">
          <FiPlus className="w-4 h-4" />
          <span>New User</span>
        </button>
        <button className="sm:hidden p-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors">
          <FiPlus className="w-5 h-5" />
        </button>

        {/* Help Icon */}
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors hidden md:block">
          <FiHelpCircle className="w-5 h-5 text-gray-700" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 md:gap-3 pl-2 md:pl-4 ml-2 border-l border-gray-200">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="Sarah Johnson"
            className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover border-2 border-white shadow-sm"
          />
          <div className="hidden lg:flex flex-col leading-tight">
            <span className="text-sm font-semibold text-gray-900">Sarah Johnson</span>
            <span className="text-xs text-gray-500">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
