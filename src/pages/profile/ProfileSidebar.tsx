import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { RiLogoutCircleRLine, RiMedalLine } from "react-icons/ri";
import { TfiClipboard, TfiCreditCard, TfiUser } from "react-icons/tfi";

const ProfileSidebar: React.FC = () => {
  const location = useLocation();

  // Sidebar menu items
  const menuItems = [
    {
      label: "Shaxsiy maʼlumotlar",
      icon: <TfiUser />,
      to: "/PersonalInformation",
    },
    {
      label: "Eʼlonlarim",
      icon: <TfiClipboard />,
      to: "/elons",
    },
    {
      label: "Sevimli eʼlonlar",
      icon: <FiHeart />,
      to: "/favorites",
    },
    {
      label: "Taʼriflar",
      icon: <TfiCreditCard />,
      to: "/tariffs",
    },
    {
      label: "Reyting",
      icon: <RiMedalLine />,
      to: "",
    },
    {
      label: "Chiqish",
      icon: <RiLogoutCircleRLine />,
      to: "",
    },
  ];

  return (
    <div className="w-full lg:w-[320px] lg:rounded-2xl overflow-hidden border border-[#AAB2BD] shadow">
      {/* Top section */}
      <div className="bg-gradient-to-r from-[#009966] to-[#66cc99] h-28 relative flex justify-center items-center rounded-b-[20px]">
        <div className="absolute bottom-[-40px] hidden lg:flex">
          <img
            src="/path-to-avatar.jpg"
            alt="Munira Egamberdiyeva"
            className="w-20 h-20 rounded-full border-4 border-white object-cover"
          />
        </div>

        <div className="flex items-center gap-5 lg:hidden">
          <img
            src="/path-to-avatar.jpg"
            alt="Munira Egamberdiyeva"
            className="w-20 h-20 rounded-full border-4 border-white object-cover"
          />
          <span className="flex flex-col text-[#FFFFFF]">
            <h2 className="text-center text-lg font-semibold">
              Munira Egamberdiyeva
            </h2>
            <p className="text-center text-sm font-medium">
              Veb va mobil dizayner
            </p>
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="mt-12 pb-6">
        <span className="lg:flex lg:flex-col items-center hidden">
          <h2 className="text-center text-lg font-semibold text-[#0F172B]">
            Munira Egamberdiyeva
          </h2>
          <p className="text-center text-[#0F172B] text-sm font-medium">
            Veb va mobil dizayner
          </p>
        </span>

        <div className="mt-6 flex flex-col divide-y divide-gray-200">
          {menuItems.map((item) => (
            <MenuItem
              key={item.label}
              label={item.label}
              icon={item.icon}
              to={item.to}
              active={location.pathname === item.to}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

interface MenuItemProps {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  to?: string;
}

const MenuItem: React.FC<MenuItemProps> = ({ label, icon, active, to }) => {
  const Wrapper: React.ElementType = to ? Link : "button";

  return (
    <Wrapper
      {...(to ? { to } : {})}
      className={`flex items-center gap-3 px-4 py-3 w-full text-sm font-medium ${
        active
          ? "bg-[#E6F4F1] text-[#009966]"
          : "text-[#0F172B] hover:bg-gray-50"
      }`}
    >
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </Wrapper>
  );
};

export default ProfileSidebar;
