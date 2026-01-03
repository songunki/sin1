
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">S</div>
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-gray-900' : 'text-white'}`}>신일특수조명</span>
        </div>
        
        <nav className="hidden md:block">
          <ul className={`flex gap-8 font-semibold ${isScrolled ? 'text-gray-700' : 'text-white/90'}`}>
            <li><a href="#" className="hover:text-blue-500 transition-colors">홈</a></li>
            <li><a href="#products" className="hover:text-blue-500 transition-colors">제품소개</a></li>
            <li><a href="#about" className="hover:text-blue-500 transition-colors">회사소개</a></li>
            <li><a href="#contact" className="hover:text-blue-500 transition-colors">문의하기</a></li>
          </ul>
        </nav>

        <button className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
