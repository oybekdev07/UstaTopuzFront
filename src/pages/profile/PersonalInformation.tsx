import { useState } from "react";
import { CiEdit } from "react-icons/ci";
import ProfileSidebar from "./ProfileSidebar";

interface FormData {
  firstName: string;
  lastName: string;
  password: string;
  address: string;
  email: string;
  phone: string;
  telegram: string;
  serviceType: string;
  speciality: string;
}

function PersonalInformation() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    password: "",
    address: "",
    email: "",
    phone: "",
    telegram: "",
    serviceType: "",
    speciality: "",
  });

  const handleChange =
    (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: e.target.value });
    };

  return (
    <div className="lg:px-4 lg:py-8">
      <div className="max-w-[1250px] mx-auto flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full lg:w-[320px]">
          <ProfileSidebar />
        </div>

        {/* Forma */}
        <div className="w-full flex-1">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-[#0F172B] text-xl font-semibold">
              Shaxsiy maʼlumotlar
            </h2>
            <button
              onClick={() => console.log("Saqlash tugmasi bosildi")}
              className="flex items-center gap-2 text-sm text-white bg-[#FE9A00] px-4 py-2 rounded-full hover:bg-[#e68a00]"
            >
              <CiEdit className="w-4 h-4" />
              Saqlash
            </button>
          </div>

          {/* Shaxsiy maʼlumotlar maydonlari */}
          {[
            {
              label: "Ism",
              placeholder: "Ismingiz",
              type: "text",
              key: "firstName",
            },
            {
              label: "Familiya",
              placeholder: "Familiyangiz",
              type: "text",
              key: "lastName",
            },
            {
              label: "Email",
              placeholder: "name@gmail.com",
              type: "email",
              key: "email",
            },
            {
              label: "Parol",
              placeholder: "* * * * * *",
              type: "password",
              key: "password",
            },
            {
              label: "Manzil",
              placeholder: "Masalan, Toshkent vil., Chilonzor",
              type: "text",
              key: "address",
            },
          ].map((field, idx) => (
            <div key={idx} className="mb-4">
              <label className="text-xs text-gray-700 font-medium block mb-1">
                {field.label}
              </label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={formData[field.key as keyof FormData] || ""}
                onChange={handleChange(field.key as keyof FormData)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#009966]"
              />
            </div>
          ))}

          <h2 className="text-[#0F172B] text-lg font-semibold mt-8 mb-4">
            Bog’lanish uchun maʼlumot
          </h2>

          {/* Aloqa maʼlumotlari */}
          {[
            {
              label: "Telefon raqami",
              placeholder: "+998 ** *** ** **",
              type: "tel",
              key: "phone",
            },
            {
              label: "Telegram username",
              placeholder: "@yourusername",
              type: "text",
              key: "telegram",
            },
          ].map((field, idx) => (
            <div key={idx} className="mb-4">
              <label className="text-xs text-gray-700 font-medium block mb-1">
                {field.label}
              </label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={formData[field.key as keyof FormData] || ""}
                onChange={handleChange(field.key as keyof FormData)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#009966]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PersonalInformation;
