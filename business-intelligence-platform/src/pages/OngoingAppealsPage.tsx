import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Table, Input, DatePicker, Button, ConfigProvider, Space, Typography } from 'antd';
import { ArrowRightOutlined, ArrowLeftOutlined, SearchOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { trademarkAppealsService } from '../services/trademarkAppealsService';
import type { TrademarkAppeal } from '../types/trademarkAppeals';
import dayjs, { type Dayjs } from 'dayjs';

const { RangePicker } = DatePicker;

export default function OngoingAppealsPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState('');
  const [dateRange, setDateRange] = useState<[Dayjs | null, Dayjs | null]>([null, null]);
  const [appliedSearchText, setAppliedSearchText] = useState('');
  const [appliedDateRange, setAppliedDateRange] = useState<[Dayjs | null, Dayjs | null]>([null, null]);
  const [direction, setDirection] = useState<'ltr' | 'rtl'>(i18n.language === 'ar' ? 'rtl' : 'ltr');
  const [expandedRowKeys, setExpandedRowKeys] = useState<string[]>([]);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    setDirection(i18n.language === 'ar' ? 'rtl' : 'ltr');
  }, [i18n.language]);

  const { data, isLoading } = useQuery({
    queryKey: ['ongoingAppeals', currentPage, appliedSearchText, appliedDateRange],
    queryFn: () => trademarkAppealsService.getAppeals({
      page: currentPage,
      limit: 10,
      status: 'ongoing',
      applicationNumber: appliedSearchText || undefined,
      dateFrom: appliedDateRange[0] ? appliedDateRange[0].format('YYYY-MM-DD') : undefined,
      dateTo: appliedDateRange[1] ? appliedDateRange[1].format('YYYY-MM-DD') : undefined,
    }),
  });

  const baseColumns: ColumnsType<TrademarkAppeal> = [
    {
      title: t('trademarksAppeals.ongoingPage.columns.requestNumber'),
      dataIndex: 'request_number',
      key: 'request_number',
      width: 150,
      align: 'start',
    },
    {
      title: t('trademarksAppeals.ongoingPage.columns.appealDate'),
      dataIndex: 'created_date',
      key: 'created_date',
      width: 150,
      align: 'start',
      sorter: (a, b) => dayjs(a.created_date).unix() - dayjs(b.created_date).unix(),
      showSorterTooltip: false,
      render: (date: string) => dayjs(date).format('YYYY-MM-DD'),
    },
    {
      title: t('trademarksAppeals.ongoingPage.columns.category'),
      dataIndex: 'category',
      key: 'category',
      width: 100,
      align: 'start',
    },
  ];

  const detailColumns: ColumnsType<TrademarkAppeal> = [
    {
      title: t('trademarksAppeals.ongoingPage.columns.arabicName'),
      dataIndex: 'arabicname',
      key: 'arabicname',
      width: 200,
      align: 'start',
    },
    {
      title: t('trademarksAppeals.ongoingPage.columns.englishName'),
      dataIndex: 'englishname',
      key: 'englishname',
      width: 200,
      align: 'start',
    },
    {
      title: t('trademarksAppeals.ongoingPage.columns.notes'),
      dataIndex: 'note',
      key: 'note',
      width: 250,
      ellipsis: true,
      align: 'start',
    },
    {
      title: t('trademarksAppeals.ongoingPage.columns.trademarkImage'),
      dataIndex: 'application_number_img',
      key: 'application_number_img',
      width: 120,
      align: 'start',
      render: (img: string | null) => img ? (
        <img 
          src={img} 
          alt="Trademark" 
          className="w-16 h-16 object-contain cursor-pointer"
          onClick={() => window.open(img, '_blank')}
        />
      ) : '-',
    },
    {
      title: t('trademarksAppeals.ongoingPage.columns.rejectionReasonImage'),
      dataIndex: 'similar_application_number_img',
      key: 'similar_application_number_img',
      width: 120,
      align: 'start',
      render: (img: string | null) => img ? (
        <img 
          src={img} 
          alt="Similar Trademark" 
          className="w-16 h-16 object-contain cursor-pointer"
          onClick={() => window.open(img, '_blank')}
        />
      ) : '-',
    },
  ];

  const columns = showDetails ? [...baseColumns, ...detailColumns] : baseColumns;

  const expandedRowRender = (record: TrademarkAppeal) => (
    <div className="p-4 bg-gray-50 dark:bg-gray-700">
      <Space direction="vertical" size="middle" className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Typography.Text strong className="text-gray-700 dark:text-gray-300">
              {t('trademarksAppeals.ongoingPage.columns.arabicName')}:
            </Typography.Text>
            <Typography.Paragraph className="mt-1 text-gray-900 dark:text-white">
              {record.arabicname || '-'}
            </Typography.Paragraph>
          </div>
          <div>
            <Typography.Text strong className="text-gray-700 dark:text-gray-300">
              {t('trademarksAppeals.ongoingPage.columns.englishName')}:
            </Typography.Text>
            <Typography.Paragraph className="mt-1 text-gray-900 dark:text-white">
              {record.englishname || '-'}
            </Typography.Paragraph>
          </div>
        </div>
        <div>
          <Typography.Text strong className="text-gray-700 dark:text-gray-300">
            {t('trademarksAppeals.ongoingPage.columns.notes')}:
          </Typography.Text>
          <Typography.Paragraph className="mt-1 text-gray-900 dark:text-white">
            {record.note || '-'}
          </Typography.Paragraph>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Typography.Text strong className="text-gray-700 dark:text-gray-300">
              {t('trademarksAppeals.ongoingPage.columns.trademarkImage')}:
            </Typography.Text>
            <div className="mt-2">
              {record.application_number_img ? (
                <img 
                  src={record.application_number_img} 
                  alt="Trademark" 
                  className="w-32 h-32 object-contain cursor-pointer border rounded"
                  onClick={() => window.open(record.application_number_img!, '_blank')}
                />
              ) : '-'}
            </div>
          </div>
          <div>
            <Typography.Text strong className="text-gray-700 dark:text-gray-300">
              {t('trademarksAppeals.ongoingPage.columns.rejectionReasonImage')}:
            </Typography.Text>
            <div className="mt-2">
              {record.similar_application_number_img ? (
                <img 
                  src={record.similar_application_number_img} 
                  alt="Similar Trademark" 
                  className="w-32 h-32 object-contain cursor-pointer border rounded"
                  onClick={() => window.open(record.similar_application_number_img!, '_blank')}
                />
              ) : '-'}
            </div>
          </div>
        </div>
      </Space>
    </div>
  );

  const handleSearch = () => {
    setAppliedSearchText(searchText);
    setAppliedDateRange(dateRange);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearchText('');
    setDateRange([null, null]);
    setAppliedSearchText('');
    setAppliedDateRange([null, null]);
    setCurrentPage(1);
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#2B6D63',
        },
        components: {
          Table: {
            headerBg: '#f3f4f6',
            headerColor: '#111827',
          },
        },
      }}
      direction={direction}
    >
      <main className="flex-1 overflow-y-auto p-6 lg:p-10 relative">
        <div className="w-full mb-6">
          <div className="flex items-center gap-4 mb-4">
            <Button 
              icon={direction === 'rtl' ? <ArrowRightOutlined /> : <ArrowLeftOutlined />}
              onClick={() => navigate(-1)}
              size="large"
              shape="circle"
            />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              {t('trademarksAppeals.ongoingPage.title')}
            </h2>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('trademarksAppeals.ongoingPage.searchLabel')}
              </label>
              <Input
                placeholder={t('trademarksAppeals.ongoingPage.searchPlaceholder')}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                onPressEnter={handleSearch}
                prefix={<SearchOutlined />}
                size="large"
              />
            </div>
            
            <div className="flex-1 min-w-[300px]">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('trademarksAppeals.ongoingPage.dateRangeLabel')}
              </label>
              <RangePicker
                value={dateRange}
                onChange={(dates) => setDateRange(dates as [Dayjs | null, Dayjs | null])}
                format="YYYY-MM-DD"
                size="large"
                className="w-full"
                placeholder={[t('trademarksAppeals.ongoingPage.dateFrom'), t('trademarksAppeals.ongoingPage.dateTo')]}
              />
            </div>
            
            <div className="flex gap-2">
              <Button 
                type="primary" 
                onClick={handleSearch}
                size="large"
                icon={<SearchOutlined />}
              >
                {t('trademarksAppeals.ongoingPage.searchButton')}
              </Button>
              <Button 
                onClick={handleReset}
                size="large"
              >
                {t('trademarksAppeals.ongoingPage.resetButton')}
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 mb-4">
          <Space size="middle">
            <Button
              type={showDetails ? 'default' : 'primary'}
              icon={showDetails ? <EyeInvisibleOutlined /> : <EyeOutlined />}
              onClick={() => setShowDetails(!showDetails)}
            >
              {showDetails 
                ? t('trademarksAppeals.ongoingPage.hideDetails') || 'Hide Details'
                : t('trademarksAppeals.ongoingPage.showDetails') || 'Show All Details'
              }
            </Button>
            {!showDetails && (
              <Button
                onClick={() => {
                  if (expandedRowKeys.length > 0) {
                    setExpandedRowKeys([]);
                  } else {
                    setExpandedRowKeys((data?.data || []).map(item => item.request_number));
                  }
                }}
              >
                {expandedRowKeys.length > 0 
                  ? t('trademarksAppeals.ongoingPage.collapseAll') || 'Collapse All'
                  : t('trademarksAppeals.ongoingPage.expandAll') || 'Expand All'
                }
              </Button>
            )}
          </Space>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <Table<TrademarkAppeal>
            columns={columns}
            dataSource={data?.data || []}
            rowKey="request_number"
            loading={isLoading}
            expandable={!showDetails ? {
              expandedRowRender,
              expandedRowKeys,
              onExpandedRowsChange: (keys) => setExpandedRowKeys(keys as string[]),
            } : undefined}
            pagination={{
              current: currentPage,
              pageSize: 10,
              total: data?.pagination.total || 0,
              onChange: (page) => {
                setCurrentPage(page);
              },
              showSizeChanger: false,
              showTotal: (total) => t('trademarksAppeals.ongoingPage.totalRecords', { total }),
            }}
            scroll={{ x: showDetails ? 1400 : 400 }}
          />
        </div>
      </div>
    </main>
    </ConfigProvider>
  );
}
