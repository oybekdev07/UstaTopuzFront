// components/Header.tsx
import { useRef, useState } from "react";
import { CgProfile } from "react-icons/cg";
import { GiWorld } from "react-icons/gi";
import { HiChevronDown } from "react-icons/hi";
import { IoMdAdd } from "react-icons/io";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header() {
  const modalRef = useRef<HTMLDialogElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("uz");
  const { currentUser } = useAuth();

  const languages = [
    { label: "uz", value: "uz" },
    { label: "ru", value: "ru" },
    { label: "en", value: "en" },
  ];

  const handleSelect = (lang: { label: string; value: string }) => {
    setSelected(lang.label);
    setIsOpen(false);
  };

  return (
    <div className="w-full shadow-md bg-white sticky top-0 z-50 overflow-x-hidden">
      <div className="max-w-[1290px] mx-auto px-5 py-[10px] flex items-center justify-between">
        <div className="flex items-center gap-[30px]">
          <Link to="/" className="flex items-center gap-2">
            <img
              className="w-[30px] h-[30px] cursor-pointer"
              src="./LogoUstaTop.png"
              alt="Logo"
            />
            <p className="text-[28px] font-bold text-[#00A445]">Ustatop.uz</p>
          </Link>

          <button
            className="cursor-pointer"
            onClick={() => modalRef.current?.showModal()}
          >
            <p className="font-bold flex items-center gap-2">
              Hudud <HiChevronDown size={20} />
            </p>
          </button>

          <dialog ref={modalRef} className="modal">
            <div className="modal-box rounded-[20px]">
              <h3 className="font-bold text-[20px] text-[#0F172B] text-center mb-10">
                Viloyatingizni tanlang!
              </h3>
              <ul className="grid grid-cols-2 text-center gap-6">
                {[
                  "Andijon viloyati",
                  "Buxoro viloyati",
                  "Farg’ona viloyati",
                  "Jizzax viloyati",
                  "Namangan viloyati",
                  "Navoiy viloyati",
                  "Qashqadaryo viloyati",
                  "Samarqand viloyati",
                  "Sirdaryo viloyati",
                  "Surxondaryo viloyati",
                  "Toshkent viloyati",
                  "Xorazm viloyati",
                  "Qoraqalpoqiston Res",
                ].map((region) => (
                  <Link
                    key={region}
                    to="#"
                    className="text-left text-[16px] text-[#0F172B] hover:text-[#009966] hover:font-bold"
                  >
                    {region}
                  </Link>
                ))}
              </ul>
              <div className="modal-action mt-10">
                <form method="dialog">
                  <button className="btn">Tanlash</button>
                </form>
              </div>
            </div>
          </dialog>
        </div>

        <div className="flex items-center gap-5">
          <span className="flex items-center gap-2">
            <GiWorld className="w-6 h-6 text-[#0D5EA6]" />
            <div className="relative inline-block w-20">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full border border-gray-300 rounded-lg px-4 py-1 text-left text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 flex justify-between items-center"
              >
                <span>{selected}</span>
                <HiChevronDown
                  className={`w-4 h-4 transform transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="absolute mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                  {languages.map((lang) => (
                    <button
                      key={lang.value}
                      onClick={() => handleSelect(lang)}
                      className="w-full text-left px-4 py-2 hover:bg-green-50 text-gray-700"
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </span>

          {currentUser ? (
            <>
              <Link
                to="/elonjoylash"
                className="hidden cursor-pointer py-2 px-[20px] lg:flex md:flex items-center gap-5 border-[2px] border-[#009966] rounded-[10px] text-[#009966] text-[14px]"
              >
                E'lon joylash <IoMdAdd className="text-[20px]" />
              </Link>

              <div className="relative group">
                <Link
                  to="/personalInformation"
                  className="hidden lg:flex md:flex flex-col items-center gap-1 cursor-pointer"
                >
                  <CgProfile className="w-6 h-6 text-[#0F172B]" />
                  <p className="text-[14px] text-[#0F172B] font-medium">
                    Profil
                  </p>
                </Link>
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden cursor-pointer py-2 px-[20px] lg:flex md:flex items-center gap-2 border-[2px] border-[#009966] rounded-[10px] text-[#009966] text-[14px]"
              >
                Kirish
              </Link>

              <Link
                to="/signup"
                className="hidden cursor-pointer py-2 px-[20px] lg:flex md:flex items-center gap-2 bg-[#009966] rounded-[10px] text-white text-[14px]"
              >
                Ro'yxatdan o'tish
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;
