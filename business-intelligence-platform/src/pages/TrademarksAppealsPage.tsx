import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Filter, 
  FilterX, 
  Search,
  FolderOpen,
  Clock,
  CheckCircle,
  XCircle,
  Settings,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { trademarkAppealsService } from '../services/trademarkAppealsService';
import ClusteredColumnChart from '../components/ClusteredColumnChart';

export default function TrademarksAppealsPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    year: new Date().getFullYear(),
    quarter: undefined as number | undefined,
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);

  const { data, isLoading, error } = useQuery({
    queryKey: ['trademarkAppealsStats', appliedFilters],
    queryFn: () => trademarkAppealsService.getStats(appliedFilters),
  });

  const handleApplyFilters = () => {
    setAppliedFilters(filters);
    setShowFilters(false);
  };

  const handleClearFilters = () => {
    const defaultFilters = {
      year: new Date().getFullYear(),
      quarter: undefined,
    };
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
  };

  const stats = data?.meta;
  const chartData = data?.chartData || [];

  // Only show approved, rejected, and ongoing in the chart
  const statusFields = useMemo(() => [
    { field: 'approved', name: t('trademarksAppeals.stats.accepted'), color: '#2b6d63' },
    { field: 'rejected', name: t('trademarksAppeals.stats.rejected'), color: '#9b304a' },
    { field: 'ongoing', name: t('trademarksAppeals.stats.ongoing'), color: '#016ba3' },
  ], [t]);

  return (
    <main className="flex-1 overflow-y-auto p-6 lg:p-10 relative">
      {/* Page Header */}
      <div className="w-full mb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {t('trademarksAppeals.pageTitle')}
          </h2>
        </div>

        <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-1.5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <button className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{appliedFilters.year}</span>
          </button>
          <div className="h-6 w-px bg-gray-200 dark:bg-gray-700"></div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-xl shadow-md hover:bg-primary-hover transition-all flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            <span>{t('trademarksAppeals.filters.filter')}</span>
          </button>
        </div>
      </div>

      {/* Filter Section */}
      {showFilters && (
        <div className="w-full mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 lg:p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-l from-primary/50 to-transparent"></div>
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-primary-light dark:bg-primary/20 rounded-lg text-primary">
                <Settings className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                {t('trademarksAppeals.filters.advancedSearch')}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-3">
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  {t('trademarksAppeals.filters.year')}
                </label>
                <select
                  value={filters.year}
                  onChange={(e) => setFilters({ ...filters, year: parseInt(e.target.value) })}
                  className="w-full border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 rounded-xl text-sm py-2.5 focus:border-primary focus:ring-primary dark:text-white shadow-sm"
                >
                  <option value={2025}>2025</option>
                  <option value={2024}>2024</option>
                  <option value={2023}>2023</option>
                  <option value={2022}>2022</option>
                </select>
              </div>
              <div className="lg:col-span-3">
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  {t('trademarksAppeals.filters.quarter')}
                </label>
                <select
                  value={filters.quarter || ''}
                  onChange={(e) => setFilters({ 
                    ...filters, 
                    quarter: e.target.value ? parseInt(e.target.value) : undefined 
                  })}
                  className="w-full border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 rounded-xl text-sm py-2.5 focus:border-primary focus:ring-primary dark:text-white shadow-sm"
                >
                  <option value="">{t('trademarksAppeals.filters.allQuarters')}</option>
                  <option value={1}>{t('trademarksAppeals.filters.q1')}</option>
                  <option value={2}>{t('trademarksAppeals.filters.q2')}</option>
                  <option value={3}>{t('trademarksAppeals.filters.q3')}</option>
                  <option value={4}>{t('trademarksAppeals.filters.q4')}</option>
                </select>
              </div>
              <div className="hidden lg:block lg:col-span-2"></div>
              <div className="lg:col-span-4 flex items-center justify-end gap-3 w-full">
                <button
                  onClick={handleClearFilters}
                  className="flex-1 lg:flex-none px-4 py-2.5 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-destructive hover:bg-destructive/10 dark:hover:bg-destructive/20 rounded-xl transition-colors flex justify-center items-center gap-2"
                >
                  <FilterX className="w-4 h-4" />
                  {t('trademarksAppeals.filters.clearFilter')}
                </button>
                <button
                  onClick={handleApplyFilters}
                  className="flex-1 lg:flex-none px-6 py-2.5 text-sm font-bold bg-primary text-white rounded-xl shadow-lg hover:bg-primary-hover transition-all flex justify-center items-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  {t('trademarksAppeals.filters.showResults')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Trademark Section */}
      <div className="w-full mb-5">
        <div className="flex items-center gap-3 mb-6 pb-2 border-b border-gray-100 dark:border-gray-800">
          <div className="p-2 bg-primary/10 rounded-xl text-primary">
            <FolderOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{t('trademarksAppeals.breadcrumb.trademarksAppeals')}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('trademarksAppeals.subtitle')}</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="text-gray-500 dark:text-gray-400">{t('common.loading')}</div>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <div className="text-red-500">{t('common.error')}</div>
        </div>
      ) : (
        <>
          <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
            {/* Total Appeals Card */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">
                    {t('trademarksAppeals.stats.total')}
                  </p>
                  <h3 className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
                    {stats?.grandTotal?.toLocaleString() || 0}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-primary-light dark:bg-primary/20 flex items-center justify-center text-primary">
                  <FolderOpen className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Ongoing Appeals Card */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 flex flex-col justify-between relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">
                    {t('trademarksAppeals.stats.ongoing')}
                  </p>
                  <h3 className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
                    {stats?.totalsByStatus?.ongoing?.toLocaleString() || 0}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-brand-blue-light dark:bg-brand-blue/20 flex items-center justify-center text-brand-blue">
                  <Clock className="w-5 h-5" />
                </div>
              </div>
              <button
                onClick={() => navigate('/trademarks-appeals/ongoing')}
                className="flex items-center justify-end gap-1 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-900 transition-colors mt-4"
              >
                <span>{t('common.showDetails')}</span>
                {i18n.language === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>

            {/* Accepted Appeals Card */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 flex flex-col justify-between relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">
                    {t('trademarksAppeals.stats.accepted')}
                  </p>
                  <h3 className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
                    {stats?.totalsByStatus?.approved?.toLocaleString() || 0}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-primary-light dark:bg-primary/20 flex items-center justify-center text-primary">
                  <CheckCircle className="w-5 h-5" />
                </div>
              </div>
              <button
                onClick={() => navigate('/trademarks-appeals/accepted')}
                className="flex items-center justify-end gap-1 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-900 transition-colors mt-4"
              >
                <span>{t('common.showDetails')}</span>
                {i18n.language === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>

            {/* Rejected Appeals Card */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 flex flex-col justify-between relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">
                    {t('trademarksAppeals.stats.rejected')}
                  </p>
                  <h3 className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
                    {stats?.totalsByStatus?.rejected?.toLocaleString() || 0}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-destructive/10 dark:bg-destructive/20 flex items-center justify-center text-destructive">
                  <XCircle className="w-5 h-5" />
                </div>
              </div>
              <button
                onClick={() => navigate('/trademarks-appeals/rejected')}
                className="flex items-center justify-end gap-1 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-900 transition-colors mt-4"
              >
                <span>{t('common.showDetails')}</span>
                {i18n.language === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Chart Section */}
          <div className="w-full bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-8 border border-gray-100 dark:border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <span className="w-1 h-6 bg-primary rounded-full"></span>
                  {t('trademarksAppeals.chart.title')}
                </h3>
                <p className="text-gray-400 text-sm mt-1 mr-3">
                  {t('trademarksAppeals.chart.subtitle')}
                </p>
              </div>
            </div>
            <ClusteredColumnChart data={chartData} statusFields={statusFields} />
          </div>
        </>
      )}
    </main>
  );
}
