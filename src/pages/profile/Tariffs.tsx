import ProfileSidebar from "./ProfileSidebar";
import { FaCheck } from "react-icons/fa";

function Tariffs() {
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
            E’lon berish bo’yicha ta’riflar
          </h2>

          {/* Tarif Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-5">
            {/* BOSHLANG'ICH TARIF */}
            <div className="relative bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer">
              <div className="px-6 py-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">
                    Boshlang'ich
                  </h3>
                  <p className="text-gray-500">Ishni boshlash uchun ideal</p>
                </div>

                <div className="mb-8">
                  <span className="text-4xl font-extrabold text-emerald-600">
                    0 so'm
                  </span>
                  <span className="text-gray-500">/oylik</span>
                </div>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">1 ta e'lon joylash</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">E'lon 7 kun faol</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">
                      Asosiy ma'lumotlar ko'rsatiladi
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">
                      Qidiruvda pastroqda chiqadi
                    </span>
                  </li>
                </ul>

                <button className="w-full py-3 px-6 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105 cursor-pointer">
                  Boshlash
                </button>
              </div>
            </div>

            {/* FAOL USTA TARIF */}
            <div className="relative bg-white rounded-xl shadow-2xl overflow-hidden border-2 border-emerald-500 transform scale-105 z-10 cursor-pointer">
              <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                Eng mashhur
              </div>
              <div className="px-6 py-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">
                    Faol Usta
                  </h3>
                  <p className="text-gray-500">Professional ustalar uchun</p>
                </div>

                <div className="mb-8">
                  <span className="text-4xl font-extrabold text-emerald-600">
                    29,000 so'm
                  </span>
                  <span className="text-gray-500">/oylik</span>
                </div>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">5 ta e'lon joylash</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">E'lon 14 kun faol</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">
                      To'liq profil va portfolio
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">
                      Qidiruvda yuqorida chiqadi
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">Mijozlar baholari</span>
                  </li>
                </ul>

                <button className="w-full py-3 px-6 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105 cursor-pointer">
                  Sotib Olish
                </button>
              </div>
            </div>

            {/* TOP USTA TARIF */}
            <div className="relative bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer">
              <div className="px-6 py-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">
                    Top Usta
                  </h3>
                  <p className="text-gray-500">Eng yaxshi ustalar uchun</p>
                </div>

                <div className="mb-8">
                  <span className="text-4xl font-extrabold text-emerald-600">
                    49,000 so'm
                  </span>
                  <span className="text-gray-500">/oylik</span>
                </div>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">Cheksiz e'lon joylash</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">E'lon 30 kun faol</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">
                      Premium profil ko'rinishi
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">
                      Qidiruvda birinchi sahifada
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 h-5 w-5 mr-2 mt-0.5" />
                    <span className="text-gray-700">
                      Vip belgisi va reklama
                    </span>
                  </li>
                </ul>

                <button className="w-full py-3 px-6 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105 cursor-pointer">
                  Sotib Olish
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tariffs;
