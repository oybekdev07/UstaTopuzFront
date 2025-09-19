import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";
import { FaLeaf, FaSnowflake, FaTools } from "react-icons/fa";
import { FaCarOn } from "react-icons/fa6";
import { LuSofa } from "react-icons/lu";
import {
  MdCampaign,
  MdElectricBolt,
  MdOutlineContactPhone,
  MdOutlineManageAccounts,
  MdSmartphone,
} from "react-icons/md";
import { PiSecurityCameraDuotone } from "react-icons/pi";
import { TbCategoryPlus } from "react-icons/tb";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

type Kategoriya = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  key: string;
};

const kategoriyalar: Kategoriya[] = [
  {
    icon: FaTools,
    label: "Qurilish va ta'mirlash",
    key: "category.construction",
  },
  {
    icon: MdElectricBolt,
    label: "Elekterik va santexnika",
    key: "category.electrical",
  },
  {
    icon: FaSnowflake,
    label: "Sovutish va isitish texnikasi",
    key: "category.cooling",
  },
  { icon: PiSecurityCameraDuotone, label: "Kamera", key: "category.camera" },
  { icon: LuSofa, label: "Mebel va interyer", key: "category.furniture" },
  { icon: FaCarOn, label: "Avto xizmatlar", key: "category.auto" },
  { icon: FaLeaf, label: "Bog' xizmatlari", key: "category.garden" },
  { icon: MdSmartphone, label: "Texnika va gadjetlar", key: "category.tech" },
];

function ElonJoylash() {
  const { t } = useTranslation();
  const { currentUser } = useAuth();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Kategoriya | null>(null);
  const [manzil, setManzil] = useState("");
  const [ism, setIsm] = useState("");
  const [murojaatVaqti, setMurojaatVaqti] = useState("");
  const [mutaxasislik, setMutaxasislik] = useState("");
  const [narx, setNarx] = useState("");
  const [yosh, setYosh] = useState("");
  const [tajriba, setTajriba] = useState("");
  const [bio, setBio] = useState("");
  const [phone, setPhone] = useState("");
  const [telegram, setTelegram] = useState("");
  const [files, setFiles] = useState<FileList | null>(null);

  const handleSelect = (kategoriya: Kategoriya) => {
    setSelected(kategoriya);
    setOpen(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles(e.target.files);
  };

  const handleSubmit = async () => {
    if (!currentUser) {
      alert(t("alert.loginRequired"));
      return;
    }

    if (
      !manzil.trim() ||
      !ism.trim() ||
      !murojaatVaqti.trim() ||
      !selected?.label ||
      !mutaxasislik.trim() ||
      !narx.trim() ||
      !yosh.trim() ||
      !tajriba.trim() ||
      !bio.trim() ||
      !phone.trim() ||
      !telegram.trim()
    ) {
      alert(t("alert.fillAllFields"));
      return;
    }

    try {
      await addDoc(collection(db, "ustalar"), {
        manzil,
        ism,
        murojaatVaqti,
        kategoriya: selected?.label || "",
        mutaxasislik,
        narx,
        yosh,
        tajriba,
        bio,
        phone,
        telegram,
        fayl_soni: files?.length || 0,
        createdAt: new Date(),
        uid: currentUser.uid,
      });
      alert(t("alert.success"));

      setManzil("");
      setIsm("");
      setMurojaatVaqti("");
      setMutaxasislik("");
      setNarx("");
      setYosh("");
      setTajriba("");
      setBio("");
      setPhone("");
      setTelegram("");
      setSelected(null);
      setFiles(null);
    } catch (error) {
      console.error("Xatolik:", error);
      alert(t("alert.error"));
    }
  };

  return (
    <div className="max-w-[1170px] mx-auto px-4 py-10">
      <h2 className="font-medium text-2xl text-[#0F172B] justify-center mb-8 flex items-center gap-2">
        <MdCampaign />
        {t("postAd.title")}
      </h2>
      <div className="bg-[#F8F9FA] rounded-2xl border border-[#AAB2BD] p-5 md:px-10 md:py-12">
        <h2 className="text-[#0F172B] text-xl mb-5 flex items-center gap-2">
          <MdOutlineManageAccounts />
          <span className="font-medium">{t("postAd.yourInfo.title")}</span>
        </h2>

        {/* Asosiy form */}
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                {t("postAd.yourInfo.address")}
              </legend>
              <input
                type="text"
                value={manzil}
                onChange={(e) => setManzil(e.target.value)}
                className="input w-full max-w-[500px]"
                placeholder={t("postAd.yourInfo.addressPlaceholder")}
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                {t("postAd.yourInfo.fullName")}
              </legend>
              <input
                type="text"
                value={ism}
                onChange={(e) => setIsm(e.target.value)}
                className="input w-full max-w-[500px]"
                placeholder={t("postAd.yourInfo.fullNamePlaceholder")}
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                {t("postAd.yourInfo.contactTime")}
              </legend>
              <input
                type="text"
                value={murojaatVaqti}
                onChange={(e) => setMurojaatVaqti(e.target.value)}
                className="input w-full max-w-[500px]"
                placeholder={t("postAd.yourInfo.contactTimePlaceholder")}
                required
              />
            </fieldset>

            <div className="flex flex-col md:flex-row items-start gap-4">
              <fieldset className="fieldset w-full md:w-1/2">
                <legend className="fieldset-legend">
                  {t("postAd.yourInfo.category")}
                </legend>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    className="select w-full cursor-pointer flex justify-between items-center border border-gray-300 px-3 py-2 rounded"
                  >
                    {selected ? (
                      <span className="flex items-center gap-2">
                        <selected.icon className="w-4 h-4 text-gray-600" />
                        <span>{t(selected.key)}</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <TbCategoryPlus className="w-4 h-4 text-gray-600" />
                        {t("postAd.yourInfo.selectCategory")}
                      </span>
                    )}
                  </button>
                  {open && (
                    <div className="absolute mt-1 w-full bg-white border border-gray-300 rounded shadow z-10 max-h-60 overflow-auto">
                      {kategoriyalar.map((kategoriya, idx) => {
                        const Icon = kategoriya.icon;
                        return (
                          <label
                            key={idx}
                            className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
                          >
                            <input
                              type="radio"
                              name="kategoriya"
                              value={kategoriya.label}
                              checked={selected?.label === kategoriya.label}
                              onChange={() => handleSelect(kategoriya)}
                              className="accent-blue-600"
                              required
                            />
                            <Icon className="w-4 h-4 text-gray-600" />
                            <span>{t(kategoriya.key)}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              </fieldset>
              <fieldset className="fieldset w-full md:w-1/2">
                <legend className="fieldset-legend">
                  {t("postAd.yourInfo.specialization")}
                </legend>
                <input
                  type="text"
                  value={mutaxasislik}
                  onChange={(e) => setMutaxasislik(e.target.value)}
                  className="input w-full"
                  placeholder={t("postAd.yourInfo.specializationPlaceholder")}
                  required
                />
              </fieldset>
            </div>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                {t("postAd.yourInfo.price")}
              </legend>
              <input
                type="text"
                value={narx}
                onChange={(e) => setNarx(e.target.value)}
                className="input w-full max-w-[500px]"
                placeholder={t("postAd.yourInfo.pricePlaceholder")}
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                {t("postAd.yourInfo.age")}
              </legend>
              <input
                type="text"
                value={yosh}
                onChange={(e) => setYosh(e.target.value)}
                className="input w-full max-w-[500px]"
                placeholder={t("postAd.yourInfo.agePlaceholder")}
                required
              />
            </fieldset>
          </div>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              {t("postAd.yourInfo.experience")}
            </legend>
            <input
              type="text"
              value={tajriba}
              onChange={(e) => setTajriba(e.target.value)}
              className="input w-full max-w-[500px]"
              placeholder={t("postAd.yourInfo.experiencePlaceholder")}
              required
            />
          </fieldset>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <fieldset className="fieldset w-full md:w-auto">
              <legend className="fieldset-legend">
                {t("postAd.yourInfo.additionalInfo")}
              </legend>
              <textarea
                className="textarea h-24 w-full md:w-[500px]"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder={t("postAd.yourInfo.bio")}
                required
              ></textarea>
            </fieldset>

            <div className="flex items-center gap-4">
              <label className="w-[100px] h-[100px] border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center cursor-pointer hover:border-emerald-500">
                <input
                  type="file"
                  className="hidden"
                  multiple
                  onChange={handleFileChange}
                />
                <Plus className="text-emerald-600 w-8 h-8" />
              </label>
              <div>
                <p className="text-gray-900 font-medium">
                  {t("postAd.yourInfo.uploadPhoto")}
                </p>
                <p className="text-gray-500 text-sm">
                  {t("postAd.yourInfo.uploadHint")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-[#0F172B] text-xl mt-8 mb-6 flex items-center gap-2">
          <MdOutlineContactPhone />
          <span className="font-medium text-[#0F172B]">
            {t("postAd.contactInfo.title")}
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              {t("postAd.contactInfo.phone")}
            </legend>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input w-full"
              placeholder={t("postAd.contactInfo.phonePlaceholder")}
              required
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              {t("postAd.contactInfo.telegram")}
            </legend>
            <input
              type="text"
              value={telegram}
              onChange={(e) => setTelegram(e.target.value)}
              className="input w-full"
              placeholder={t("postAd.contactInfo.telegramPlaceholder")}
              required
            />
          </fieldset>

          <div className="flex flex-col">
            <label className="flex items-center gap-2 mb-3">
              <input
                type="checkbox"
                defaultChecked
                className="checkbox checkbox-success w-5 h-5"
                required
              />
              <h3 className="text-[#0F172B] text-[13px] font-medium">
                {t("postAd.agreement.part1")}{" "}
                <span className="text-[#009966] font-bold">
                  {t("postAd.agreement.part2")}
                </span>
              </h3>
            </label>
            <button
              onClick={handleSubmit}
              className="h-[40px] md:w-auto w-full rounded-[5px] bg-[#009966] text-[#FFFFFF] font-medium text-sm cursor-pointer"
            >
              {t("postAd.submitButton")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ElonJoylash;
