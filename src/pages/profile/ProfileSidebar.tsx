import React, { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { RiLogoutCircleRLine, RiMedalLine } from "react-icons/ri";
import { TfiClipboard, TfiCreditCard, TfiUser } from "react-icons/tfi";
import { useAuth } from "../../context/AuthContext";
import { storage, db } from "../../firebase/config";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc } from "firebase/firestore";

interface ProfileSidebarProps {
  firstName?: string;
  lastName?: string;
  avatar?: string;
  phone?: string;
  userId?: string | null;
}

const ProfileSidebar: React.FC<ProfileSidebarProps> = ({
  firstName,
  lastName,
  avatar,
  phone,
  userId,
}) => {
  const location = useLocation();
  const { logout } = useAuth();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Chiqishda xatolik", error);
    }
  };

  // Avatar tanlash va yuklash
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!userId || !e.target.files?.[0]) return;
    const file = e.target.files[0];
    setUploading(true);

    try {
      const storageRef = ref(storage, `avatars/${userId}`);
      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);

      await updateDoc(doc(db, "users", userId), { avatar: downloadURL });

      window.location.reload();
    } catch (error) {
      console.error("Avatar yuklashda xatolik:", error);
    } finally {
      setUploading(false);
    }
  };

  const menuItems = [
    {
      label: "Shaxsiy maʼlumotlar",
      icon: <TfiUser />,
      to: "/PersonalInformation",
    },
    { label: "Eʼlonlarim", icon: <TfiClipboard />, to: "/elons" },
    { label: "Sevimli eʼlonlar", icon: <FiHeart />, to: "/favorites" },
    { label: "Taʼriflar", icon: <TfiCreditCard />, to: "/tariffs" },
    { label: "Reyting", icon: <RiMedalLine />, to: "/rating" },
    {
      label: "Chiqish",
      icon: <RiLogoutCircleRLine />,
      to: "",
      onClick: handleLogout,
    },
  ];

  return (
    <div className="w-full lg:w-[320px] lg:rounded-2xl overflow-hidden border border-[#AAB2BD] shadow">
      {/* Top section */}
      <div className="bg-gradient-to-r from-[#009966] to-[#66cc99] h-28 relative flex justify-center items-center rounded-b-[20px]">
        <div className="absolute bottom-[-40px] flex flex-col items-center">
          <img
            src={avatar || "/default-avatar.png"}
            alt="Avatar"
            onClick={handleAvatarClick}
            className="w-20 h-20 rounded-full border-4 border-white object-cover cursor-pointer hover:opacity-80 transition"
          />
          {uploading && (
            <p className="text-xs text-white mt-1">Yuklanmoqda...</p>
          )}
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {/* Content */}
      <div className="mt-12 pb-6">
        <span className="flex flex-col items-center">
          <h2 className="text-center text-lg font-semibold text-[#0F172B]">
            {firstName || ""} {lastName || ""}
          </h2>
          {phone && (
            <p className="text-[18px] text-gray-600 mt-1 font-semibold">
              {phone}
            </p>
          )}
        </span>

        <div className="mt-6 flex flex-col divide-y divide-gray-200">
          {menuItems.map((item) => {
            // ✅ Active bo'lish sharti: location.pathname menu yo'liga teng bo‘lsa
            const isActive =
              location.pathname === item.to ||
              (location.pathname === "/profile" &&
                item.to === "/PersonalInformation");

            return (
              <MenuItem
                key={item.label}
                label={item.label}
                icon={item.icon}
                to={item.to}
                active={isActive}
                onClick={item.onClick}
              />
            );
          })}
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
  onClick?: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({
  label,
  icon,
  active,
  to,
  onClick,
}) => {
  const Wrapper: React.ElementType = to ? Link : "button";

  return (
    <Wrapper
      {...(to ? { to } : { onClick })}
      className={`flex items-center gap-3 px-4 py-3 w-full text-sm font-medium transition-colors ${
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
