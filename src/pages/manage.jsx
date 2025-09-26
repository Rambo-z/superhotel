// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button, Tabs, TabsContent, TabsList, TabsTrigger, useToast } from '@/components/ui';

import { BookingList } from '@/components/BookingList';
export default function ManagePage(props) {
  const {
    toast
  } = useToast();
  const [rooms, setRooms] = React.useState([]);
  const [bookings, setBookings] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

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
          getCount: false,
          orderBy: [{
            createdAt: 'desc'
          }]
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
    timeSlot: booking.time_slot,
    customerName: booking.customer_name,
    customerPhone: booking.phone,
    status: booking.status,
    notes: booking.notes
  }));
  const handleUpdateStatus = async (bookingId, newStatus) => {
    try {
      await props.$w.cloud.callDataSource({
        dataSourceName: 'bookings',
        methodName: 'wedaUpdateV2',
        params: {
          data: {
            status: newStatus
          },
          filter: {
            where: {
              _id: {
                $eq: bookingId
              }
            }
          }
        }
      });

      // 重新加载数据
      await loadBookings();
      toast({
        title: "操作成功",
        description: `预订状态已更新为${newStatus === 'completed' ? '已完成' : '已取消'}`
      });
    } catch (error) {
      console.error('更新状态失败:', error);
      toast({
        title: "操作失败",
        description: error.message || "请稍后重试",
        variant: "destructive"
      });
    }
  };
  const activeBookings = mapBookings.filter(b => b.status === 'booked');
  const completedBookings = mapBookings.filter(b => b.status === 'completed');
  const cancelledBookings = mapBookings.filter(b => b.status === 'cancelled');
  if (loading) {
    return <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-xl font-semibold text-gray-900">预订管理</h1>
              <span className="text-sm text-gray-600">经理视图</span>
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
            <h1 className="text-xl font-semibold text-gray-900">预订管理</h1>
            <span className="text-sm text-gray-600">经理视图</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="active" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="active">活跃预订</TabsTrigger>
            <TabsTrigger value="completed">已完成</TabsTrigger>
            <TabsTrigger value="cancelled">已取消</TabsTrigger>
          </TabsList>
          
          <TabsContent value="active" className="mt-6">
            <BookingList bookings={activeBookings} rooms={mapRooms} onUpdateStatus={handleUpdateStatus} />
          </TabsContent>
          
          <TabsContent value="completed" className="mt-6">
            <BookingList bookings={completedBookings} rooms={mapRooms} onUpdateStatus={handleUpdateStatus} />
          </TabsContent>
          
          <TabsContent value="cancelled" className="mt-6">
            <BookingList bookings={cancelledBookings} rooms={mapRooms} onUpdateStatus={handleUpdateStatus} />
          </TabsContent>
        </Tabs>
      </main>
    </div>;
}