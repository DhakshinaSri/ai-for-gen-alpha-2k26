import logo from "@/assets/bluglwlogo.png";
import RegisterButton from "@/components/common-components/RegisterButton";

export default function Navbar() {
  return (
    <nav className="bg-[#101010] fixed w-full top-0 left-0 z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24 items-center">
          
          {/* Logo */}
          <div className="cursor-pointer">
            <a href="#home">
              <img src={logo} alt="Company Logo" className="h-13 w-auto" />
            </a>
          </div>

          {/* Register Button */}
          <RegisterButton />
        </div>
      </div>
    </nav>
  );
}