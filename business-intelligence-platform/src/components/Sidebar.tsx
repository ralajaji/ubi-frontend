import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import {
  BarChart3,
  Lightbulb,
  BadgeCheck,
  Pencil,
  Copyright,
  Crown,
  DollarSign,
  Server,
  Smartphone,
  Gavel,
  Award,
  Users,
  Rocket,
  Building2,
  Globe,
  LogOut,
} from 'lucide-react';

export default function Sidebar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const menuSections = [
    {
      titleKey: 'sidebar.sections.ipOperations',
      items: [
        { icon: BarChart3, labelKey: 'sidebar.items.ipStats', href: '#' },
        { icon: Lightbulb, labelKey: 'sidebar.items.patents', href: '#' },
        { icon: BadgeCheck, labelKey: 'sidebar.items.trademarks', href: '#' },
        { icon: Pencil, labelKey: 'sidebar.items.designs', href: '#' },
        { icon: Copyright, labelKey: 'sidebar.items.copyrights', href: '#' },
      ],
    },
    {
      titleKey: 'sidebar.sections.strategyPolicies',
      items: [
        { icon: Crown, labelKey: 'sidebar.items.strategyOffice', href: '#' },
      ],
    },
    {
      titleKey: 'sidebar.sections.corporateResources',
      items: [
        { icon: DollarSign, labelKey: 'sidebar.items.finance', href: '#' },
        { icon: Server, labelKey: 'sidebar.items.it', href: '#' },
      ],
    },
    {
      titleKey: 'sidebar.sections.corporateAffairs',
      items: [
        { icon: Smartphone, labelKey: 'sidebar.items.digitalEngagement', href: '#' },
        { icon: Gavel, labelKey: 'sidebar.items.ipDisputes', href: '/trademarks-appeals' },
      ],
    },
    {
      titleKey: 'sidebar.sections.fifthSector',
      items: [
        { icon: Award, labelKey: 'sidebar.items.qualityExcellence', href: '#' },
        { icon: Users, labelKey: 'sidebar.items.beneficiaryAffairs', href: '#' },
        { icon: Rocket, labelKey: 'sidebar.items.ipEmpowerment', href: '#' },
        { icon: Building2, labelKey: 'sidebar.items.ceoOffice', href: '#' },
      ],
    },
  ];

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  return (
    <aside className="w-72 bg-white border-l border-border-light flex flex-col h-full shrink-0 z-20 hidden lg:flex shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4 bg-gradient-to-b from-slate-50 to-white shrink-0">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
          <img 
            src="/src/assets/saip_logo.png" 
            alt="SAIP Logo" 
            className="w-6 h-6 object-contain"
          />
        </div>
        <h1 className="text-sm font-bold text-primary leading-tight">
          {t('sidebar.title')}
        </h1>
      </div>

      {/* Menu Items */}
      <div className="flex flex-col gap-0.5 px-3 py-3 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent hover:scrollbar-thumb-slate-400">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-1">
            <div className="text-[10px] font-bold text-slate-400 px-3 mt-3 mb-1.5 uppercase tracking-wider">
              {t(section.titleKey)}
            </div>
            {section.items.map((item, itemIndex) => {
              const Icon = item.icon;
              const isActive = item.href !== '#' && location.pathname === item.href;
              const className = `flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-primary/10 text-primary font-semibold border-l-3 border-primary shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-primary'
              }`;
              
              const content = (
                <>
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                      isActive
                        ? 'text-primary'
                        : 'text-slate-400 group-hover:text-primary'
                    }`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  <span className="text-[13px] leading-tight">{t(item.labelKey)}</span>
                </>
              );
              
              if (item.href === '#') {
                return (
                  <a key={itemIndex} href="#" className={className}>
                    {content}
                  </a>
                );
              }
              
              return (
                <Link key={itemIndex} to={item.href} className={className}>
                  {content}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-50/50 shrink-0">
        <div className="flex items-center justify-between gap-2.5 mb-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="size-9 rounded-full bg-cover bg-center border border-slate-200 shadow-sm shrink-0"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuACKwDvCeaKd51XBArsZ3R_cdEK7mJPY_3fB9dLuVKgyw1W1grGF6MjFbfwPNm3331RfkdkGsGLF9xXrMm4bfrb7VP9xgT1Ng6LCRtbuACp00PtLEt8Cc3v1-VLF0tgwN9QrKOCPRvjcBci86o3rOPLwIk36fv_Ow5bNw13Pcx8MC0qv_dkjeldqEElkGElcDv4o8PSllcOfQyqVQaO09WR-X5BvOAA3yuQU4pJGgM_XVGUM1p0YSMMuuXuGFWV65i9L8Vb92gf7pXD")',
              }}
            />
            <div className="flex flex-col overflow-hidden min-w-0">
              <p className="text-[13px] font-semibold text-slate-800 truncate">{t('sidebar.user.name')}</p>
              <p className="text-[11px] text-slate-500 truncate">{t('sidebar.user.email')}</p>
            </div>
          </div>
          <button
            className="flex items-center justify-center p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition-all shadow-sm hover:shadow shrink-0"
            title={t('sidebar.logout')}
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
        <button
          onClick={toggleLanguage}
          className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-primary hover:border-primary/30 text-[11px] font-semibold transition-all shadow-sm hover:shadow"
        >
          <Globe className="w-4 h-4" />
          <span>{t('header.switchLanguage')}</span>
        </button>
      </div>
    </aside>
  );
}
