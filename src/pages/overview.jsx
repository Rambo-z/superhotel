// @ts-ignore;
import React from 'react';

// @ts-ignore;
import { CalendarGrid } from '@/components/CalendarGrid';
export default function OverviewPage(props) {
  const [rooms, setRooms] = React.useState([]);
  const [bookings, setBookings] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [stats, setStats] = React.useState({
    total: 0,
    completed: 0,
    active: 0,
    cancelled: 0
  });

  // 加载包厢数据
  const loadRooms = async () => {
    try {
      const result = await props.$w.cloud.callDataSource({
        dataSourceName: 'rooms',
        methodName: 'wedaGetRecordsV2',
        params: {
          select: {
            $master: true
          },
          getCount: false
        }
      });
      setRooms(result.records || []);
    } catch (error) {
      console.error('加载包厢失败:', error);
    }
  };

  // 加载预订数据
  const loadBookings = async () => {
    try {
      const result = await props.$w.cloud.callDataSource({
        dataSourceName: 'bookings',
        methodName: 'wedaGetRecordsV2',
        params: {
          select: {
            $master: true
          },
          getCount: false
        }
      });
      const bookingList = result.records || [];
      setBookings(bookingList);

      // 计算统计数据
      const stats = {
        total: bookingList.length,
        completed: bookingList.filter(b => b.status === 'completed').length,
        active: bookingList.filter(b => b.status === 'booked').length,
        cancelled: bookingList.filter(b => b.status === 'cancelled').length
      };
      setStats(stats);
    } catch (error) {
      console.error('加载预订失败:', error);
    }
  };

  // 初始化加载数据
  React.useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([loadRooms(), loadBookings()]);
      setLoading(false);
    };
    loadData();
  }, []);

  // 数据映射
  const mapRooms = rooms.map(room => ({
    id: room._id,
    name: room.name,
    capacity: room.capacity
  }));
  const mapBookings = bookings.map(booking => ({
    id: booking._id,
    roomId: booking.room_id,
    date: booking.date,
    status: booking.status,
    customerName: booking.customer_name
  }));
  if (loading) {
    return <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-xl font-semibold text-gray-900">包厢预订总览</h1>
              <span className="text-sm text-gray-600">总经理视图（只读）</span>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="text-gray-500">加载中...</div>
          </div>
        </main>
      </div>;
  }
  return <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold text-gray-900">包厢预订总览</h1>
            <span className="text-sm text-gray-600">总经理视图（只读）</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
              <div className="text-sm text-gray-600">总预订数</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
              <div className="text-sm text-gray-600">已完成</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <div className="text-2xl font-bold text-orange-600">{stats.active}</div>
              <div className="text-sm text-gray-600">进行中</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <div className="text-2xl font-bold text-red-600">{stats.cancelled}</div>
              <div className="text-sm text-gray-600">已取消</div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
              <span className="text-sm text-gray-600">空闲</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-orange-100 border border-orange-300 rounded"></div>
              <span className="text-sm text-gray-600">已预订</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-100 border border-red-300 rounded"></div>
              <span className="text-sm text-gray-600">已取消</span>
            </div>
          </div>
        </div>

        <CalendarGrid rooms={mapRooms} bookings={mapBookings} selectedDate={null} onDateChange={() => {}} />
      </main>
    </div>;
}