import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase/config";
import { useParams } from "react-router-dom";
import {
  BsFillTelephoneFill,
  BsClock,
  BsGeoAlt,
  BsCashCoin,
  BsPerson,
  BsBriefcase,
} from "react-icons/bs";
import { MdWork, MdAttachFile, MdCalendarToday } from "react-icons/md";
import { FaTelegram } from "react-icons/fa";
import { useTranslation } from "react-i18next";

interface ElonData {
  ism: string;
  bio: string;
  kategoriya: string;
  manzil: string;
  murojaatVaqti: string;
  mutaxasislik: string;
  narx: string;
  phone: string;
  tajriba: string;
  telegram: string;
  yosh: string;
  createdAt: any;
  fayl_soni: number;
}

export default function ElonKorish() {
  const { id } = useParams<{ id: string }>();
  const [elon, setElon] = useState<ElonData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    if (!id) {
      setError(t("errors.idNotFound"));
      setLoading(false);
      return;
    }

    const fetchElon = async () => {
      try {
        const docRef = doc(db, "ustalar", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setElon(docSnap.data() as ElonData);
        } else {
          setError(t("errors.notFound"));
        }
      } catch (error) {
        console.error("Error fetching elon:", error);
        setError(t("errors.fetchFailed"));
      } finally {
        setLoading(false);
      }
    };

    fetchElon();
  }, [id, t]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );

  if (error)
    return (
      <div className="max-w-4xl mx-auto p-6 mt-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <p className="text-red-600 font-medium">{error}</p>
        </div>
      </div>
    );

  if (!elon) return null;

  return (
    <div className="max-w-4xl mx-auto p-6 mt-6">
      {/* Sarlavha qismi */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-300 rounded-full flex items-center justify-center text-2xl font-bold text-blue-700">
              {elon.ism ? elon.ism.charAt(0).toUpperCase() : "U"}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{elon.ism}</h1>
              <div className="flex items-center gap-2 mt-1 text-gray-600">
                <BsBriefcase className="text-blue-500" />
                <span>{elon.mutaxasislik}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <div className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-sm font-medium">
                  <span className="font-semibold">{elon.tajriba}</span>{" "}
                  {t("general.yearsOfExperience")}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${elon.phone}`}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
            >
              <BsFillTelephoneFill className="text-lg" />
              {t("buttons.call")}
            </a>

            <a
              href={`https://t.me/${elon.telegram.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
            >
              <FaTelegram className="text-lg" />
              Telegram
            </a>
          </div>
        </div>
      </div>

      {/* Asosiy ma'lumotlar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Chap ustun */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">
            {t("sections.generalInfo")}
          </h2>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="mt-1 text-blue-500">
                <BsPerson className="text-lg" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{t("labels.age")}</p>
                <p className="font-medium">
                  {elon.yosh} {t("general.ageUnit")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 text-blue-500">
                <MdWork className="text-lg" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{t("labels.category")}</p>
                <p className="font-medium">{elon.kategoriya}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 text-blue-500">
                <BsGeoAlt className="text-lg" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{t("labels.address")}</p>
                <p className="font-medium">{elon.manzil}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 text-blue-500">
                <BsClock className="text-lg" />
              </div>
              <div>
                <p className="text-sm text-gray-500">
                  {t("labels.contactTime")}
                </p>
                <p className="font-medium">{elon.murojaatVaqti}</p>
              </div>
            </div>
          </div>
        </div>

        {/* O'ng ustun */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">
            {t("sections.pricing")}
          </h2>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="mt-1 text-blue-500">
                <BsCashCoin className="text-lg" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{t("labels.salary")}</p>
                <p className="font-medium">{elon.narx} so'm</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 text-blue-500">
                <MdAttachFile className="text-lg" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{t("labels.files")}</p>
                <p className="font-medium">
                  {elon.fayl_soni} {t("general.filesUnit")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 text-blue-500">
                <MdCalendarToday className="text-lg" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{t("labels.postDate")}</p>
                <p className="font-medium">
                  {elon.createdAt?.toDate
                    ? elon.createdAt.toDate().toLocaleDateString("uz-UZ")
                    : t("general.noData")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          {t("sections.about")}
        </h2>
        <p className="text-gray-700 leading-relaxed">{elon.bio}</p>
      </div>

      {/* Kontakt tugmalari */}
      <div className="bg-blue-50 rounded-xl p-6 text-center">
        <h3 className="text-lg font-medium text-gray-800 mb-4">
          {t("sections.contact")}
        </h3>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href={`tel:${elon.phone}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
          >
            <BsFillTelephoneFill />
            {elon.phone}
          </a>

          <a
            href={`https://t.me/${elon.telegram.replace("@", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
          >
            <FaTelegram />
            {elon.telegram}
          </a>
        </div>
      </div>
    </div>
  );
}
