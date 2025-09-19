import { FC, InputHTMLAttributes, useEffect, useState } from "react";
import { Star, Search, Heart, Phone, MapPin } from "lucide-react";
import {
  arrayRemove,
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { auth, db } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

/* BUTTON */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "ghost" | "secondary";
}

export const Button: FC<ButtonProps> = ({
  variant = "default",
  children,
  className = "",
  ...props
}) => {
  const base =
    "px-4 py-2 rounded-xl font-medium focus:outline-none transition-all duration-200 flex items-center justify-center";
  const variants = {
    default:
      "bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600 shadow-md hover:shadow-lg",
    ghost:
      "bg-transparent text-green-600 hover:bg-green-50 border border-green-600",
    secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

/* INPUT */
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  withIcon?: boolean;
}

export const Input: FC<InputProps> = ({
  className = "",
  withIcon,
  ...props
}) => (
  <div className="relative">
    <input
      className={`border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600 w-full ${className}`}
      {...props}
    />
    {withIcon && (
      <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
    )}
  </div>
);

/* CATEGORY */
interface CategoryProps {
  name: string;
  icon: string;
  onClick: () => void;
  active: boolean;
}

export const Category: FC<CategoryProps> = ({
  name,
  icon,
  onClick,
  active,
}) => (
  <div
    onClick={onClick}
    className={`flex flex-col items-center gap-2 cursor-pointer transition-transform duration-300 ${
      active ? "scale-105" : ""
    }`}
  >
    <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-[114px] xl:h-[114px] rounded-full p-1 bg-gradient-to-br from-white to-green-600 hover:scale-110 transition-transform duration-300 ease-in-out overflow-clip">
      <div className="w-full h-full rounded-full p-1 bg-white flex items-center justify-center">
        <img
          src={icon}
          alt={name}
          className="object-contain w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-[100px] xl:h-[100px]"
        />
      </div>
    </div>
    <span
      className={`text-xs sm:text-sm text-center font-medium px-1 ${
        active ? "text-green-600" : "text-gray-800"
      }`}
    >
      {name}
    </span>
  </div>
);

/* MASTER CARD */
interface MasterCardProps {
  avatarUrl: string;
  name: string | JSX.Element;
  rating: number;
  experience: number;
  badgeText?: string;
  location: string;
  phone: string;
  services: string[];
  priceRange: string;
  onOrder: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  masterId: string;
}

export const MasterCard: FC<MasterCardProps> = ({
  avatarUrl,
  name,
  rating,
  experience,
  badgeText,
  phone,
  location,
  services,
  priceRange,
  onOrder,
  isFavorite = false,
  onToggleFavorite,
}) => {
  const { t } = useTranslation();
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  return (
    <div className="border border-gray-300 rounded-xl p-4 sm:p-6 relative bg-white w-full max-w-md mx-auto sm:max-w-full cursor-pointer">
      {/* ACTION BUTTONS */}
      <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex flex-col gap-3 space-x-2">
        <button className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-500 rounded-full flex items-center justify-center text-white hover:bg-orange-600 cursor-pointer">
          <a href={`tel:${phone}`}>
            <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>
        </button>
        <button
          className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer ${
            isFavorite ? "bg-red-100" : "bg-white border border-gray-200"
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite && onToggleFavorite();
          }}
        >
          <Heart
            className={`w-4 h-4 sm:w-5 sm:h-5 ${
              isFavorite ? "text-red-500 fill-red-500" : "text-gray-400"
            }`}
          />
        </button>
      </div>
      {/* INFO */}
      <div className="flex items-center space-x-3 sm:space-x-4 mb-3 sm:mb-4">
        <img
          src={avatarUrl}
          alt={typeof name === "string" ? name : "avatar"}
          className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <p className="text-base sm:text-lg font-semibold text-gray-900 whitespace-pre-line">
            {name}
          </p>
          <div className="flex items-center mt-1">
            {[...Array(fullStars)].map((_, i) => (
              <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400" />
            ))}
            {hasHalf && (
              <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 opacity-50" />
            )}
            {[...Array(5 - fullStars - (hasHalf ? 1 : 0))].map((_, i) => (
              <Star
                key={i + fullStars + 1}
                className="w-3 h-3 sm:w-4 sm:h-4 text-gray-200"
              />
            ))}
            <span className="text-xs sm:text-sm text-gray-500 ml-2">
              ({experience} {t("home.yearsExperience")})
            </span>
          </div>
        </div>
      </div>
      {badgeText && (
        <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded-md mb-3 sm:mb-4">
          {badgeText}
        </span>
      )}
      <div className="flex items-center text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
        <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
        <span className="truncate">{location}</span>
      </div>
      <div className="flex flex-wrap gap-1 sm:gap-2 mb-4 sm:mb-6">
        {services.slice(0, 3).map((service, idx) => (
          <span
            key={idx}
            className="bg-gray-100 text-gray-700 text-xs px-2 py-1 sm:px-3 sm:py-1 rounded-full truncate max-w-[120px] sm:max-w-none"
          >
            {service}
          </span>
        ))}
        {services.length > 3 && (
          <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
            +{services.length - 3}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-3 sm:gap-4">
        <p className="text-sm sm:text-base font-semibold text-gray-900 truncate">
          {t("home.servicePrice")}: {priceRange} {t("home.currency")}
        </p>
        <button
          onClick={onOrder}
          className="bg-green-600 text-white text-xs sm:text-sm font-medium px-4 py-2 sm:px-6 sm:py-3 rounded-lg hover:bg-green-700 cursor-pointer"
        >
          {t("home.order")}
        </button>
      </div>
    </div>
  );
};

/* HOME PAGE */
export default function Home() {
  const [elonlar, setElonlar] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  // ismni 10 ta harfdan keyin bo'lib chiqaramiz
  const formatName = (name: string) => {
    if (name.length > 21) {
      return (
        <>
          {name.slice(0, 21)}
          <br />
          {name.slice(21)}
        </>
      );
    }
    return name;
  };

  useEffect(() => {
    const getDocuments = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "ustalar"));
        const data: any[] = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() });
        });
        setElonlar(data);

        // localStorage ga saqlash
        data.forEach((master) => {
          localStorage.setItem(`master_${master.id}`, JSON.stringify(master));
        });
      } catch (error) {
        console.error("Error fetching ustalar:", error);
      }
    };
    getDocuments();

    const fetchUserFavorites = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const userData = userSnap.data();
        setFavorites(userData.favorites || []);
      }
    };
    fetchUserFavorites();
  }, []);

  const toggleFavorite = async (masterId: string) => {
    const user = auth.currentUser;

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const userData = userSnap.data();
        const currentFavorites = userData.favorites || [];

        if (currentFavorites.includes(masterId)) {
          await updateDoc(userRef, {
            favorites: arrayRemove(masterId),
          });
          setFavorites((prev) => prev.filter((id) => id !== masterId));
        } else {
          await updateDoc(userRef, {
            favorites: arrayUnion(masterId),
          });
          setFavorites((prev) => [...prev, masterId]);
        }
      } else {
        await setDoc(userRef, {
          favorites: [masterId],
        });
        setFavorites([masterId]);
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  // Kategoriya nomlarini tilga qarab olish
  const getCategoryName = (categoryKey: string) => {
    return t(`categories.${categoryKey}`);
  };

  // Kategoriya tanlashda ishlatiladigan asosiy kategoriya kalitlari
  const categoryKeys = [
    "construction",
    "electricPlumbing",
    "coolingHeating",
    "camera",
    "furniture",
    "autoServices",
    "gardenServices",
    "techGadgets",
  ];

  // Kategoriya rasmlari uchun to'g'ri yo'llar
  const getCategoryIconPath = (categoryKey: string) => {
    const iconMap: Record<string, string> = {
      construction: "/profil.png",
      electricPlumbing: "/Elektrik-Santexnika.svg",
      coolingHeating: "/Sovutish-va-isitish-texnikasi.svg",
      camera: "/kamera.svg",
      furniture: "/mebel.svg",
      autoServices: "/Avto-xizmatlar.svg",
      gardenServices: "/bogbon.png",
      techGadgets: "/texnika-va-gatjetla.svg",
    };

    return iconMap[categoryKey] || `/images/categories/${categoryKey}.svg`;
  };

  // Firestore'dagi kategoriya nomlarini tilga moslab filter qilish
  const getLocalizedCategoryFilter = (categoryName: string) => {
    // Hozirgi til
    const currentLanguage = i18n.language;

    // Kategoriya nomlarini tilga qarab qidirish
    const categoryMappings: Record<string, Record<string, string>> = {
      construction: {
        uz: "Qurilish va ta'mirlash",
        ru: "Строительство и ремонт",
        en: "Construction and repair",
      },
      electricPlumbing: {
        uz: "Elekterik va santexnika",
        ru: "Электрика и сантехника",
        en: "Electrical and plumbing",
      },
      coolingHeating: {
        uz: "Sovutish va isitish texnikasi",
        ru: "Охлаждение и отопление",
        en: "Cooling and heating",
      },
      camera: {
        uz: "Kamera",
        ru: "Камеры",
        en: "Cameras",
      },
      furniture: {
        uz: "Mebel va interyer",
        ru: "Мебель и интерьер",
        en: "Furniture and interior",
      },
      autoServices: {
        uz: "Avto xizmatlar",
        ru: "Автоуслуги",
        en: "Auto services",
      },
      gardenServices: {
        uz: "Bog' xizmatlari",
        ru: "Садовые услуги",
        en: "Garden services",
      },
      techGadgets: {
        uz: "Texnika va gadjetlar",
        ru: "Техника и гаджеты",
        en: "Technology and gadgets",
      },
    };

    // Tanlangan kategoriya nomiga mos keladigan asosiy kategoriya kalitini topish
    const matchedCategoryKey = Object.keys(categoryMappings).find((key) =>
      Object.values(categoryMappings[key]).includes(categoryName)
    );

    if (matchedCategoryKey) {
      // Agar kategoriya topilsa, barcha tillardagi nomlarini qaytarish
      return Object.values(categoryMappings[matchedCategoryKey]);
    }

    // Agar mos kelmasa, faqat berilgan nomni qaytarish
    return [categoryName];
  };

  const filteredElonlar = elonlar.filter((e) => {
    const matchesSearch =
      search === "" ||
      e.ism.toLowerCase().includes(search.toLowerCase()) ||
      (Array.isArray(e.mutaxasislik)
        ? e.mutaxasislik.some((m: string) =>
            m.toLowerCase().includes(search.toLowerCase())
          )
        : e.mutaxasislik.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory =
      !selectedCategory ||
      (e.kategoriya &&
        getLocalizedCategoryFilter(selectedCategory).some(
          (category: string) => {
            // Firestore'dagi kategoriya nomini to'g'ri solishtirish
            const categoryLower = category.toLowerCase();
            const eCategoryLower = e.kategoriya.toLowerCase();

            // Kategoriya nomlarini qisman solishtirish
            return (
              eCategoryLower.includes(categoryLower) ||
              categoryLower.includes(eCategoryLower)
            );
          }
        ));

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-gradient-to-b min-h-screen">
      <div className="text-gray-900">
        {/* HERO */}
        <section>
          <div className="py-6 lg:py-12 px-4 grid lg:grid-cols-2 gap-6 lg:gap-8 items-center mx-auto max-w-7xl">
            <div className="order-2 lg:order-1">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
                  {t("hero.title")}
                </span>
              </h1>
              <p className="mb-6 text-lg sm:text-xl text-gray-600 max-w-[600px]">
                {t("hero.desc")}
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center max-w-2xl gap-3">
                <div className="flex-1 w-full">
                  <Input
                    placeholder={t("home.searchPlaceholder")}
                    withIcon
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <Button className="whitespace-nowrap cursor-pointer w-full sm:w-auto mt-2 sm:mt-0">
                  <Search className="w-4 h-4 mr-2" />
                  {t("home.search")}
                </Button>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end order-1 lg:order-2">
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full opacity-20"></div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-green-400 rounded-full opacity-20"></div>
                <img
                  src="/usta.png"
                  alt="Hero"
                  className="w-full max-w-md lg:max-w-full h-auto rounded-2xl shadow-xl relative z-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section id="categories" className="bg-gray-50 py-8 lg:py-12">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-6 sm:mb-8 md:mb-10">
                {t("home.categoriesTitle")}
              </h2>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8 gap-3 sm:gap-4">
              {categoryKeys.map((categoryKey, i) => {
                const categoryName = getCategoryName(categoryKey);
                return (
                  <Category
                    key={i}
                    name={categoryName}
                    icon={getCategoryIconPath(categoryKey)}
                    active={selectedCategory === categoryName}
                    onClick={() =>
                      setSelectedCategory(
                        selectedCategory === categoryName ? null : categoryName
                      )
                    }
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* ANNOUNCEMENTS */}
        <section className="bg-gray-50 py-8 lg:py-12">
          <div className="mx-auto max-w-7xl px-4 flex flex-col items-center">
            <h2 className="text-2xl font-bold mb-6 text-center">
              {t("home.topMasters")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full">
              {filteredElonlar.length > 0 ? (
                filteredElonlar.map((e) => {
                  return (
                    <MasterCard
                      key={e.id || Math.random()}
                      avatarUrl={e.avatarUrl || "/images/ruslan.jpg"}
                      name={formatName(e.ism)}
                      rating={e.rating || 4.8}
                      experience={e.tajriba}
                      badgeText={e.murojaatVaqti}
                      location={e.manzil}
                      services={
                        Array.isArray(e.mutaxasislik)
                          ? e.mutaxasislik
                          : [e.mutaxasislik]
                      }
                      priceRange={e.narx}
                      phone={e.phone}
                      masterId={e.id}
                      isFavorite={favorites.includes(e.id)}
                      onToggleFavorite={() => toggleFavorite(e.id)}
                      onOrder={() => navigate(`/ElonKorish/${e.id}`)}
                    />
                  );
                })
              ) : (
                <p className="text-gray-500 col-span-full text-center py-8">
                  {t("home.notFound")}
                </p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
