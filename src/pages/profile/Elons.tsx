import { useState } from "react";
import ProfileSidebar from "./ProfileSidebar";
import { CiStar } from "react-icons/ci";
import { IoLocation } from "react-icons/io5";
import { FaTrashCan } from "react-icons/fa6";
import { MdModeEditOutline } from "react-icons/md";

function Elons() {
  const [activeTab, setActiveTab] = useState<"active" | "archived">("active");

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
              <div className="p-5 border border-[#90A4BB] rounded-lg">
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Left Block */}
                  <div className="flex md:flex-col items-center md:items-start gap-2 shrink-0">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/9187/9187604.png"
                      alt="User"
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <p className="text-sm font-medium text-[#0F172BB2]">
                      Qurilish va tamirlash
                    </p>
                    <p className="text-sm font-medium text-[#90A4BB]">
                      1.000.000 so’m
                    </p>
                  </div>

                  {/* Center Block */}
                  <div className="flex flex-col md:w-[200px]">
                    <p className="text-[#0F172B] text-base font-semibold">
                      Ruslan Rajapboyev
                    </p>
                    <div className="flex gap-2 items-center mt-1">
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <CiStar key={i} className="w-4 h-4 text-yellow-500" />
                        ))}
                      </div>
                      <p className="text-xs text-[#0F172BB2]">(5 ta izoh)</p>
                    </div>
                  </div>

                  {/* Right Block */}
                  <div className="flex flex-col flex-1">
                    <h3 className="text-[#0F172B] text-sm md:text-base font-medium mb-2">
                      Uyingizni siz xohlagan dizaynda remont qilib beramiz
                    </h3>
                    <div className="flex flex-wrap gap-2 text-[#90A4BB] text-xs md:text-sm">
                      <div className="flex items-center gap-1">
                        <IoLocation />
                        <span>Qoraqalpoqiston Respublikasi</span>
                      </div>
                      <span className="ml-auto md:ml-0">02.07.2025</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 mt-4">
                  <MdModeEditOutline className="text-[#009966] cursor-pointer w-5 h-5" />
                  <FaTrashCan className="text-red-600 cursor-pointer w-5 h-5" />
                </div>
              </div>
            )}

            {activeTab === "archived" && (
              <div className="p-5 border border-[#90A4BB] rounded-lg">
                Arxivlangan e’lonlar kontenti shu yerda chiqadi.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Elons;
