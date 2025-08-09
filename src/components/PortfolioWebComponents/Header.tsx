


import logo from "../../assets/logo.png";

export const Header = () => {
  return (
    <header className="absolute top-0 left-0 w-full bg-black bg-opacity-0 text-white py-4 z-10">
      <div className="container mx-auto flex items-center px-6 relative">
        {/* Logo */}
        <img src={logo} alt="KBH Logo" className="h-48 pr-12" />

        {/* Navbar */}
        <nav className="flex items-center space-x-4 mt-[60px] self-start"> {/* Adjusted mt-[-10px] to move up */}
          <ul className="hidden md:flex space-x-8 text-lg">
            <li><a href="#home" className="hover:text-orange-400">Home</a></li>
            <li><a href="#delights" className="hover:text-orange-400">Our Delights</a></li>
            <li><a href="#contact" className="hover:text-orange-400">Contact Us</a></li>
          </ul>

          {/* Mobile Navbar (Hamburger Menu) */}
          <ul className="md:hidden flex flex-col items-center space-y-4 text-lg">
            <li><a href="#home" className="hover:text-orange-400">Home</a></li>
            <li><a href="#delights" className="hover:text-orange-400">Our Delights</a></li>
            <li><a href="#contact" className="hover:text-orange-400">Contact Us</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};













// export const Header = () => {
//     return (
//       <header className="bg-black text-white p-4 flex justify-between items-center">
//         <h1 className="text-xl font-bold">KBH</h1>
//         <nav>
//           <ul className="flex gap-4">
//             <li><a href="#" className="hover:text-yellow-400">Home</a></li>
//             <li><a href="#" className="hover:text-yellow-400">Our Delights</a></li>
//             <li><a href="#" className="hover:text-yellow-400">Contact Us</a></li>
//           </ul>
//         </nav>
//       </header>
//     );
//   };