import { AiFillHome } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import { FaFacebook, FaInstagram, FaTelegram } from "react-icons/fa";
import { IoIosAddCircle } from "react-icons/io";
import { RxHamburgerMenu } from "react-icons/rx";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleCategoryClick = () => {
    if (location.pathname === "/") {
      // If we're already on the home page, scroll to categories
      const categoriesSection = document.getElementById("categories");
      if (categoriesSection) {
        categoriesSection.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // If we're on another page, navigate to home and then scroll to categories
      navigate("/");
      // Use a small timeout to ensure the home page has loaded before scrolling
      setTimeout(() => {
        const categoriesSection = document.getElementById("categories");
        if (categoriesSection) {
          categoriesSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <>
      <div className="shadow-inner shadow-gray-300 overflow-x-hidden">
        <div className="lg:py-[93px] sm:py-[60px] py-4 md:px-10 lg:px-5 mx-auto lg:max-w-[819px] md:max-w-[819px] max-w-[400px] text-[13px] font-medium text-[#000000] flex flex-col-reverse md:flex-row lg:flex-row justify-between lg:gap-10 gap-4">
          {/* Icons */}
          <div className="w-full lg:w-1/2">
            <span className="flex items-center gap-[30px] mb-5">
              <FaInstagram className="w-6 h-6 cursor-pointer hover:text-[#00A945] transition-colors duration-200" />
              <FaTelegram className="w-6 h-6 cursor-pointer hover:text-[#00A945] transition-colors duration-200" />
              <FaFacebook className="w-6 h-6 cursor-pointer hover:text-[#00A945] transition-colors duration-200" />
            </span>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Til</legend>
              <select
                defaultValue="O'zbek"
                className="select lg:max-w-[250px] md:max-w-[250px] max-w-[400px] h-[40px] bg-transparent"
              >
                <option>O'zbek</option>
                <option>Rus</option>
                <option>English</option>
              </select>
            </fieldset>
          </div>
          {/* Icons */}
          <hr className="border-[#90A4BB] lg:hidden md:hidden" />
          {/* Links */}
          <div className="flex lg:flex-row lg:justify-between md:gap-5 gap-[40px] w-full">
            <div className="flex flex-col gap-[15px]">
              <Link
                className="hover:text-[#00A945] transition-colors duration-200 text-[12px] lg:text-[14px] md:text-[13px]"
                to="/BizHaqimizda"
              >
                Biz haqimizda
              </Link>
              <Link
                className="hover:text-[#00A945] transition-colors duration-200 text-[12px] lg:text-[14px] md:text-[13px]"
                to="/ElonBeruvchilargaBagishlangan"
              >
                E'lon beruvchilarga bag'ishlangan
              </Link>
              <a
                href="https://t.me/nazarov_mk"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00A945] transition-colors duration-200 text-[12px] lg:text-[14px] md:text-[13px]"
              >
                Ustatop.uz adminiga yozish
              </a>
              <Link
                className="hover:text-[#00A945] transition-colors duration-200 text-[12px] lg:text-[14px] md:text-[13px]"
                to="/QollabQuvvatlash"
              >
                Qollab Quvvatlash
              </Link>
            </div>
            <div className="flex flex-col gap-[15px]">
              <Link
                className="hover:text-[#00A945] transition-colors duration-200 text-[12px] lg:text-[14px] md:text-[13px]"
                to="/personalInformation"
              >
                Shaxsiy hisob
              </Link>
              <Link
                className="hover:text-[#00A945] transition-colors duration-200 text-[12px] lg:text-[14px] md:text-[13px]"
                to="/elonjoylash"
              >
                E'lon joylashtirish
              </Link>
              <Link
                className="hover:text-[#00A945] transition-colors duration-200 text-[12px] lg:text-[14px] md:text-[13px]"
                to="/ElonJoylashtirishQoidalari"
              >
                E'lon joylashtirish qoidalari
              </Link>
              <Link
                className="hover:text-[#00A945] transition-colors duration-200 text-[12px] lg:text-[14px] md:text-[13px]"
                to="/HamkorlikUchun"
              >
                Hamkorlik Uchun
              </Link>
            </div>
          </div>
          {/* Links */}
        </div>
      </div>

      {/* Mobile foot header */}
      <div className="fixed bottom-0 left-0 w-full shadow-[4px_4px_20px_0px_#0099661A,_-4px_-4px_20px_0px_#0099661A] bg-white z-50 overflow-x-hidden">
        <div className="md:hidden lg:hidden flex justify-between mx-auto max-w-[639px] px-5 w-full py-3">
          <Link to="/" className="flex flex-col items-center gap-2">
            <AiFillHome className="w-[30px] h-[30px] text-[#444950]" />
            <p>Home</p>
          </Link>
          <button
            onClick={handleCategoryClick}
            className="flex flex-col items-center gap-2"
          >
            <RxHamburgerMenu className="w-[30px] h-[30px] text-[#444950]" />
            <p>Kategoriya</p>
          </button>
          <Link to="/elonjoylash" className="flex flex-col items-center gap-2">
            <IoIosAddCircle className="w-[30px] h-[30px] text-[#444950]" />
            <p>E'lon joylash</p>
          </Link>
          <Link
            to="/personalInformation"
            className="flex flex-col items-center gap-2"
          >
            <CgProfile className="w-[30px] h-[30px] text-[#444950]" />
            <p>Profil</p>
          </Link>
        </div>
      </div>
      {/* Mobile foot header */}
    </>
  );
}

export default Footer;
