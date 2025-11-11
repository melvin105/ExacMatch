import { ChartComponent, SeriesCollectionDirective, SeriesDirective, LineSeries, DateTime, Legend, Tooltip, Category, Inject } from '@syncfusion/ej2-react-charts';
import { applicationTrendsData } from '../../data/Dashboard';

const ApplicationTrends = () => {
  // Prepare chart data
  const chartData = applicationTrendsData.map(item => ({
    month: item.month,
    applications: item.applications
  }));

  const primaryxAxis = { 
    valueType: 'Category',
    title: 'Month',
    labelStyle: { color: '#6B7280' },
    lineStyle: { color: '#E5E7EB' }
  };

  const primaryyAxis = { 
    title: 'Applications',
    labelStyle: { color: '#6B7280' },
    lineStyle: { color: '#E5E7EB' },
    majorGridLines: { color: '#F3F4F6' }
  };

  const chartArea = { 
    border: { 
      width: 0 
    } 
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-5 md:p-6">
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">Application Trends</h2>
        <button className="text-xs sm:text-sm text-brand-600 hover:text-brand-700 font-semibold transition-colors">
          View Detailed Analytics
        </button>
      </div>
      <div className="h-64 sm:h-72 md:h-80">
        <ChartComponent
          id="applicationTrends"
          primaryXAxis={primaryxAxis}
          primaryYAxis={primaryyAxis}
          chartArea={chartArea}
          tooltip={{ enable: true }}
          legendSettings={{ visible: false }}
        >
          <Inject services={[LineSeries, DateTime, Legend, Tooltip, Category]} />
          <SeriesCollectionDirective>
            <SeriesDirective
              dataSource={chartData}
              xName="month"
              yName="applications"
              type="Line"
              width={2}
              marker={{ visible: true, width: 6, height: 6, fill: '#9ABF00', border: { width: 2, color: '#ffffff' } }}
              fill="#9ABF00"
            />
          </SeriesCollectionDirective>
        </ChartComponent>
      </div>
    </div>
  );
};

export default ApplicationTrends;

