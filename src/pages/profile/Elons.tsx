import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import ProfileSidebar from "./ProfileSidebar";
import { CiStar } from "react-icons/ci";
import { IoLocation } from "react-icons/io5";
import { FaTrashCan } from "react-icons/fa6";
import { MdModeEditOutline } from "react-icons/md";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebase/config";

interface ElonData {
  id: string;
  ism: string;
  manzil: string;
  mutaxasislik: string;
  narx: string;
  kategoriya: string;
  murojaatVaqti: string;
  yosh: string;
  tajriba: string;
  bio: string;
  phone: string;
  telegram: string;
  fayl_soni: number;
  createdAt: any;
  uid: string;
}

function Elons() {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<"active" | "archived">("active");
  const [elons, setElons] = useState<ElonData[]>([]);
  const [editingElon, setEditingElon] = useState<ElonData | null>(null);
  const [formData, setFormData] = useState<Partial<ElonData>>({});
  const [loading, setLoading] = useState(true);

  // Fetch user's announcements
  useEffect(() => {
    const fetchElons = async () => {
      if (!currentUser) return;
      setLoading(true);
      try {
        const q = query(
          collection(db, "ustalar"),
          where("uid", "==", currentUser.uid)
        );
        const querySnapshot = await getDocs(q);
        const elonData: ElonData[] = [];
        querySnapshot.forEach((doc) => {
          elonData.push({ id: doc.id, ...doc.data() } as ElonData);
        });
        setElons(elonData);
      } catch (error) {
        console.error("Error fetching elons:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchElons();
  }, [currentUser]);

  // Handle delete
  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, "ustalar", id));
      setElons(elons.filter((elon) => elon.id !== id));
      alert("E'lon muvaffaqiyatli o'chirildi ✅");
    } catch (error) {
      console.error("Error deleting elon:", error);
      alert("E'lonni o'chirishda xatolik yuz berdi ❌");
    }
  };

  // Handle edit
  const handleEdit = (elon: ElonData) => {
    setEditingElon(elon);
    setFormData({
      ism: elon.ism,
      manzil: elon.manzil,
      mutaxasislik: elon.mutaxasislik,
      narx: elon.narx,
      kategoriya: elon.kategoriya,
      murojaatVaqti: elon.murojaatVaqti,
      yosh: elon.yosh,
      tajriba: elon.tajriba,
      bio: elon.bio,
      phone: elon.phone,
      telegram: elon.telegram,
    });
  };

  // Handle form change
  const handleChange =
    (field: keyof ElonData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData({ ...formData, [field]: e.target.value });
    };

  // Handle save
  const handleSave = async () => {
    if (!editingElon || !currentUser) return;
    try {
      const elonRef = doc(db, "ustalar", editingElon.id);
      await updateDoc(elonRef, formData);
      setElons(
        elons.map((elon) =>
          elon.id === editingElon.id ? { ...elon, ...formData } : elon
        )
      );
      setEditingElon(null);
      alert("E'lon muvaffaqiyatli tahrirlandi ✅");
    } catch (error) {
      console.error("Error updating elon:", error);
      alert("E'lonni tahrirlashda xatolik yuz berdi ❌");
    }
  };

  return (
    <div className="lg:px-4 lg:py-8">
      <div className="max-w-[1250px] mx-auto flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full lg:w-[320px]">
          <ProfileSidebar />
        </div>
        {/* Content */}
        <div className="w-full flex-1 px-5 pb-5">
          <h2 className="text-[#0F172B] text-xl font-semibold mb-5">
            E’lonlarim
          </h2>
          {/* Tabs */}
          <div className="flex border border-[#90A4BB] rounded-lg overflow-hidden w-full">
            {["active", "archived"].map((tab) => (
              <button
                key={tab}
                className={`w-1/2 text-center py-3 font-medium transition-colors duration-200 ${
                  activeTab === tab
                    ? "bg-[#0099664D] text-[#009966] cursor-pointer"
                    : "bg-white text-[#0F172B] hover:bg-gray-50 cursor-pointer"
                }`}
                onClick={() => setActiveTab(tab as "active" | "archived")}
              >
                {tab === "active" ? "Faol e’lonlar" : "Arxivlangan e’lonlar"}
              </button>
            ))}
          </div>
          {/* Tab contents */}
          <div className="mt-5">
            {activeTab === "active" && (
              <div>
                {loading ? (
                  <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                  </div>
                ) : elons.length > 0 ? (
                  elons.map((elon) => (
                    <div
                      key={elon.id}
                      className="p-5 border border-[#90A4BB] rounded-lg mb-4"
                    >
                      <div className="flex flex-col md:flex-row gap-4">
                        {/* Left Block */}
                        <div className="flex md:flex-col items-center md:items-start gap-2 shrink-0">
                          <img
                            src="https://cdn-icons-png.flaticon.com/512/9187/9187604.png"
                            alt="User"
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <p className="text-sm font-medium text-[#0F172BB2]">
                            {elon.kategoriya}
                          </p>
                          <p className="text-sm font-medium text-[#90A4BB]">
                            {elon.narx} so’m
                          </p>
                        </div>
                        {/* Center Block */}
                        <div className="flex flex-col md:w-[200px]">
                          <p className="text-[#0F172B] text-base font-semibold">
                            {elon.ism}
                          </p>
                          <div className="flex gap-2 items-center mt-1">
                            <div className="flex">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <CiStar
                                  key={i}
                                  className="w-4 h-4 text-yellow-500"
                                />
                              ))}
                            </div>
                            <p className="text-xs text-[#0F172BB2]">
                              (5 ta izoh)
                            </p>
                          </div>
                        </div>
                        {/* Right Block */}
                        <div className="flex flex-col flex-1">
                          <h3 className="text-[#0F172B] text-sm md:text-base font-medium mb-2">
                            {elon.mutaxasislik}
                          </h3>
                          <div className="flex flex-wrap gap-2 text-[#90A4BB] text-xs md:text-sm">
                            <div className="flex items-center gap-1">
                              <IoLocation />
                              <span>{elon.manzil}</span>
                            </div>
                            <span className="ml-auto md:ml-0">
                              {elon.createdAt?.toDate
                                ? elon.createdAt
                                    .toDate()
                                    .toLocaleDateString("uz-UZ")
                                : "Ma'lumot yo'q"}
                            </span>
                          </div>
                        </div>
                      </div>
                      {/* Actions */}
                      <div className="flex justify-end gap-3 mt-4">
                        <MdModeEditOutline
                          className="text-[#009966] cursor-pointer w-5 h-5"
                          onClick={() => handleEdit(elon)}
                        />
                        <FaTrashCan
                          className="text-red-600 cursor-pointer w-5 h-5"
                          onClick={() => handleDelete(elon.id)}
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">Faol e’lonlar yo’q...</p>
                )}
              </div>
            )}
            {activeTab === "archived" && (
              <div className="p-5 border border-[#90A4BB] rounded-lg">
                Arxivlangan e’lonlar kontenti shu yerda chiqadi.
              </div>
            )}
          </div>
          {/* Edit Form */}
          {editingElon && (
            <div className="mt-5 p-5 border border-[#90A4BB] rounded-lg">
              <h3 className="text-lg font-semibold mb-4">E'lonni Tahrirlash</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Ism, Familiya</legend>
                  <input
                    type="text"
                    value={formData.ism || ""}
                    onChange={handleChange("ism")}
                    className="input w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    placeholder="Ism, Familiya"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Manzilingiz</legend>
                  <input
                    type="text"
                    value={formData.manzil || ""}
                    onChange={handleChange("manzil")}
                    className="input w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    placeholder="Masalan, Xorazm viloyati Urganch shahar"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Mutaxasislik</legend>
                  <input
                    type="text"
                    value={formData.mutaxasislik || ""}
                    onChange={handleChange("mutaxasislik")}
                    className="input w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    placeholder="Masalan, Elektrik, Santexnik"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Xizmat narxi</legend>
                  <input
                    type="text"
                    value={formData.narx || ""}
                    onChange={handleChange("narx")}
                    className="input w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    placeholder="Masalan, 100 000 so’m"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Kategoriya</legend>
                  <input
                    type="text"
                    value={formData.kategoriya || ""}
                    onChange={handleChange("kategoriya")}
                    className="input w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    placeholder="Masalan, Qurilish va ta’mirlash"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">
                    Murojaat qilish vaqti
                  </legend>
                  <input
                    type="text"
                    value={formData.murojaatVaqti || ""}
                    onChange={handleChange("murojaatVaqti")}
                    className="input w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    placeholder="Masalan, 24/7"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Yoshingiz</legend>
                  <input
                    type="text"
                    value={formData.yosh || ""}
                    onChange={handleChange("yosh")}
                    className="input w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    placeholder="Masalan, 21"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Tajribangiz</legend>
                  <input
                    type="text"
                    value={formData.tajriba || ""}
                    onChange={handleChange("tajriba")}
                    className="input w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    placeholder="Masalan, 7 yil"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Telefon raqami</legend>
                  <input
                    type="tel"
                    value={formData.phone || ""}
                    onChange={handleChange("phone")}
                    className="input w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    placeholder="+998 _ _ _ _ _ _ _ _ _"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">
                    Telegram foydalnuvchi nomi
                  </legend>
                  <input
                    type="text"
                    value={formData.telegram || ""}
                    onChange={handleChange("telegram")}
                    className="input w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    placeholder="Masalan, @Nazarov08"
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">
                    Qo’shimcha ma’lumotlar
                  </legend>
                  <textarea
                    value={formData.bio || ""}
                    onChange={handleChange("bio")}
                    className="textarea w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    placeholder="Bio"
                  ></textarea>
                </fieldset>
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-[#009966] text-white rounded-lg font-medium hover:bg-[#007d50]"
                >
                  Saqlash
                </button>
                <button
                  onClick={() => setEditingElon(null)}
                  className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg font-medium hover:bg-gray-400"
                >
                  Bekor qilish
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Elons;
