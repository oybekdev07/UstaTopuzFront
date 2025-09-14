import { useEffect, useState } from "react";
import { CiEdit } from "react-icons/ci";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../../firebase/config";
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
  avatar?: string;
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

  const [userId, setUserId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(true);

  // Foydalanuvchi ma'lumotlarini olish
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUserId(user.uid); // Har bir user uchun alohida UID
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setFormData(docSnap.data() as FormData);
          setIsEditing(false);
        }
      } else {
        setUserId(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleChange =
    (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: e.target.value });
    };

  const handleSave = async () => {
    if (!userId) return; // foydalanuvchi bo'lmasa saqlamaymiz
    await setDoc(doc(db, "users", userId), formData, { merge: true });
    setIsEditing(false);
  };

  return (
    <div className="lg:px-4 lg:py-8">
      <div className="max-w-[1250px] mx-auto flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full lg:w-[320px]">
          <ProfileSidebar
            firstName={formData.firstName}
            lastName={formData.lastName}
            avatar={formData.avatar}
            phone={formData.phone}
            userId={userId}
          />
        </div>

        {/* Forma */}
        <div className="w-full flex-1">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-[#0F172B] text-xl font-semibold">
              Shaxsiy maʼlumotlar
            </h2>
            <button
              onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
              className="flex items-center gap-2 text-sm text-white bg-[#FE9A00] px-4 py-2 rounded-full hover:bg-[#e68a00]"
            >
              <CiEdit className="w-4 h-4" />
              {isEditing ? "Saqlash" : "Tahrirlash"}
            </button>
          </div>

          {/* Maʼlumotlar */}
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
              {isEditing ? (
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={formData[field.key as keyof FormData] || ""}
                  onChange={handleChange(field.key as keyof FormData)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#009966]"
                />
              ) : (
                <p className="text-sm text-gray-800 border border-gray-200 rounded-lg px-3 py-2 bg-gray-50">
                  {field.key === "password"
                    ? "••••••"
                    : formData[field.key as keyof FormData] || "—"}
                </p>
              )}
            </div>
          ))}

          <h2 className="text-[#0F172B] text-lg font-semibold mt-8 mb-4">
            Bog’lanish uchun maʼlumot
          </h2>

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
              {isEditing ? (
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={formData[field.key as keyof FormData] || ""}
                  onChange={handleChange(field.key as keyof FormData)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#009966]"
                />
              ) : (
                <p className="text-sm text-gray-800 border border-gray-200 rounded-lg px-3 py-2 bg-gray-50">
                  {formData[field.key as keyof FormData] || "—"}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PersonalInformation;
