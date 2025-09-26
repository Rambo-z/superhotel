// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button, useToast } from '@/components/ui';

import { CalendarGrid } from '@/components/CalendarGrid';
export default function CalendarPage(props) {
  const [selectedDate, setSelectedDate] = React.useState(new Date());
  const [rooms, setRooms] = React.useState([]);
  const [bookings, setBookings] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const {
    toast
  } = useToast();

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
      toast({
        title: "加载失败",
        description: "无法加载包厢信息",
        variant: "destructive"
      });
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
      setBookings(result.records || []);
    } catch (error) {
      console.error('加载预订失败:', error);
      toast({
        title: "加载失败",
        description: "无法加载预订信息",
        variant: "destructive"
      });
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

  // 数据映射函数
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
  const handleDateChange = date => {
    setSelectedDate(date);
    props.$w.utils.navigateTo('booking', {
      date: date.toISOString()
    });
  };
  if (loading) {
    return <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-xl font-semibold text-gray-900">包厢预订管理系统</h1>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">销售视图</span>
              </div>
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
            <h1 className="text-xl font-semibold text-gray-900">包厢预订管理系统</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">销售视图</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

        <CalendarGrid rooms={mapRooms} bookings={mapBookings} selectedDate={selectedDate} onDateChange={handleDateChange} />
      </main>
    </div>;
}