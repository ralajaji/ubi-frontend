import { useTranslation } from "react-i18next";
import { RefreshCw } from "lucide-react";

export default function LandingPage() {
  const { t } = useTranslation();

  // Format current date and time
  const getCurrentDateTime = () => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    };
    return now.toLocaleDateString("en-US", options);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
      <section className="text-center space-y-6 py-8 max-w-4xl mx-auto px-4">
        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-secondary dark:text-white tracking-tight leading-tight">
          منصة <span className="text-primary">ذكاء الأعمال</span> والتحليلات
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted-foreground dark:text-gray-400 font-light max-w-2xl mx-auto">
          المنصة الموحدة لتحليل البيانات واستكشاف الرؤى
        </p>

        {/* Last Refresh Badge */}
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground dark:text-gray-500 mt-8 bg-white/50 dark:bg-black/20 w-fit mx-auto px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm">
          <RefreshCw className="h-4 w-4" />
          <span dir="ltr">Last refresh: {getCurrentDateTime()}</span>
        </div>

        {/* Optional Description */}
        <p className="text-base text-muted-foreground dark:text-gray-500 max-w-xl mx-auto mt-6 leading-relaxed">
          {t("landing.description")}
        </p>
      </section>
    </div>
  );
}
