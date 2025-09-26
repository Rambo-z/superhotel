// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button, useToast } from '@/components/ui';
// @ts-ignore;
import { ArrowLeft } from 'lucide-react';

import { BookingForm } from '@/components/BookingForm';
export default function BookingPage(props) {
  const {
    toast
  } = useToast();
  const dateParam = props.$w.page.dataset.params.date;
  const selectedDate = dateParam ? new Date(dateParam) : new Date();
  const [rooms, setRooms] = React.useState([]);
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
      toast({
        title: "加载失败",
        description: "无法加载包厢信息",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };
  React.useEffect(() => {
    loadRooms();
  }, []);

  // 数据映射
  const mapRooms = rooms.map(room => ({
    id: room._id,
    name: room.name,
    capacity: room.capacity
  }));
  const handleSubmit = async bookingData => {
    try {
      const currentUser = props.$w.auth.currentUser;
      const bookingRecord = {
        room_id: bookingData.roomId,
        date: bookingData.date,
        time_slot: bookingData.timeSlot,
        customer_name: bookingData.customerName,
        phone: bookingData.customerPhone,
        status: 'booked',
        created_by: currentUser?.name || '系统用户',
        notes: bookingData.notes || ''
      };
      await props.$w.cloud.callDataSource({
        dataSourceName: 'bookings',
        methodName: 'wedaCreateV2',
        params: {
          data: bookingRecord
        }
      });
      toast({
        title: "预订成功",
        description: `已为${bookingData.customerName}预订成功`
      });

      // 返回日历页面
      setTimeout(() => {
        props.$w.utils.navigateBack();
      }, 1500);
    } catch (error) {
      console.error('预订失败:', error);
      toast({
        title: "预订失败",
        description: error.message || "请稍后重试",
        variant: "destructive"
      });
    }
  };
  if (loading) {
    return <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center h-16">
              <Button variant="ghost" size="sm" onClick={() => props.$w.utils.navigateBack()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                返回
              </Button>
              <h1 className="text-xl font-semibold text-gray-900 ml-4">新建预订</h1>
            </div>
          </div>
        </header>
        <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="text-gray-500">加载中...</div>
          </div>
        </main>
      </div>;
  }
  return <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" size="sm" onClick={() => props.$w.utils.navigateBack()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              返回
            </Button>
            <h1 className="text-xl font-semibold text-gray-900 ml-4">新建预订</h1>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-semibold mb-4">预订信息</h2>
          <BookingForm rooms={mapRooms} onSubmit={handleSubmit} />
        </div>
      </main>
    </div>;
}