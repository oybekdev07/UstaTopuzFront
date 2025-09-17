import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HeartOff } from "lucide-react";
import { CiStar } from "react-icons/ci";
import { IoLocation } from "react-icons/io5";
import { FaTrashCan } from "react-icons/fa6";
import { FaEye } from "react-icons/fa";
import ProfileSidebar from "./ProfileSidebar";

export default function FavoriteAds() {
  const [favoriteMasters, setFavoriteMasters] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedFavorites = localStorage.getItem("favoriteMasters");
    const favoriteIds = savedFavorites ? JSON.parse(savedFavorites) : [];

    const fetchFavoriteDetails = async () => {
      try {
        const favoritesData: any[] = [];

        for (const id of favoriteIds) {
          const masterData = localStorage.getItem(`master_${id}`);
          if (masterData) {
            favoritesData.push(JSON.parse(masterData));
          }
        }

        setFavoriteMasters(favoritesData);
      } catch (error) {
        console.error("Error fetching favorite masters:", error);
      }
    };

    fetchFavoriteDetails();
  }, []);

  const removeFavorite = (masterId: string) => {
    const savedFavorites = localStorage.getItem("favoriteMasters");
    const favoriteIds = savedFavorites ? JSON.parse(savedFavorites) : [];
    const newFavorites = favoriteIds.filter((id: string) => id !== masterId);
    localStorage.setItem("favoriteMasters", JSON.stringify(newFavorites));

    setFavoriteMasters((prev) =>
      prev.filter((master) => master.id !== masterId)
    );
  };

  const viewMaster = (masterId: string) => {
    navigate(`/ElonKorish/${masterId}`);
  };

  return (
    <div className="lg:px-4 lg:py-8">
      <div className="max-w-[1250px] mx-auto flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full lg:w-[320px]">
          <ProfileSidebar />
        </div>

        {/* Content */}
        <div className="w-full flex-1">
          <h2 className="text-[#0F172B] text-xl font-semibold mb-5">
            Sevimli E'lonlarim
          </h2>

          {/* Tab contents */}
          <div className="mt-5">
            {favoriteMasters.length > 0 ? (
              favoriteMasters.map((master) => (
                <div
                  key={master.id}
                  className="p-5 border border-[#90A4BB] rounded-lg mb-4"
                >
                  <div className="flex flex-col md:flex-row gap-4">
                    {/* Left Block */}
                    <div className="flex md:flex-col items-center md:items-start gap-2 shrink-0">
                      <img
                        src="/images/ruslan.jpg"
                        alt="User"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <p className="text-sm font-medium text-[#0F172BB2]">
                        {master.kategoriya || "Qurilish va tamirlash"}
                      </p>
                      <p className="text-sm font-medium text-[#90A4BB]">
                        {master.narx || "1.000.000 so'm"}
                      </p>
                    </div>

                    {/* Center Block */}
                    <div className="flex flex-col md:w-[200px]">
                      <p className="text-[#0F172B] text-base font-semibold">
                        {master.ism}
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
                        <p className="text-xs text-[#0F172BB2]">(5 ta izoh)</p>
                      </div>
                    </div>

                    {/* Right Block */}
                    <div className="flex flex-col flex-1">
                      <h3 className="text-[#0F172B] text-sm md:text-base font-medium mb-2">
                        {master.mutaxasislik &&
                        Array.isArray(master.mutaxasislik)
                          ? master.mutaxasislik.join(", ")
                          : master.mutaxasislik || "Ustaning xizmatlari"}
                      </h3>
                      <div className="flex flex-wrap gap-2 text-[#90A4BB] text-xs md:text-sm">
                        <div className="flex items-center gap-1">
                          <IoLocation />
                          <span>
                            {master.manzil || "Manzil ko'rsatilmagan"}
                          </span>
                        </div>
                        <span className="ml-auto md:ml-0">
                          {new Date().toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end gap-3 mt-4">
                    <button
                      onClick={() => removeFavorite(master.id)}
                      className="p-2 text-red-600 cursor-pointer rounded-full hover:bg-red-100"
                    >
                      <FaTrashCan className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => viewMaster(master.id)}
                      className="py-[7px] px-[39px] bg-[#009966B2] text-white rounded-xl flex items-center gap-2 hover:bg-[#009966]"
                    >
                      <FaEye />
                      Ko'rish
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10">
                <HeartOff className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Hozircha sevimli ustalar yo'q</p>
                <button
                  onClick={() => navigate("/")}
                  className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Ustalar ro'yxatiga o'tish
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
