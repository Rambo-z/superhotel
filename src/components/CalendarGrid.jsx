// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { ChevronLeft, ChevronRight } from 'lucide-react';
// @ts-ignore;
import { Button } from '@/components/ui';
// @ts-ignore;
import { cn } from '@/lib/utils';

const CalendarGrid = ({
  rooms,
  bookings,
  selectedDate,
  onDateChange
}) => {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());
  const getDaysInMonth = date => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  };
  const getBookingStatus = (roomId, date) => {
    const booking = bookings.find(b => b.roomId === roomId && new Date(b.date).toDateString() === date.toDateString());
    return booking ? booking.status : 'available';
  };
  const getStatusColor = status => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'booked':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  const days = getDaysInMonth(currentMonth);
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };
  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };
  return <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">预订日历</h2>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={prevMonth} className="hover:bg-gray-100">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium text-gray-700">
              {currentMonth.getFullYear()}年{currentMonth.getMonth() + 1}月
            </span>
            <Button variant="ghost" size="sm" onClick={nextMonth} className="hover:bg-gray-100">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-3 text-left text-sm font-medium text-gray-700 w-32 bg-gray-50">
                包厢
              </th>
              {weekDays.map(day => <th key={day} className="p-3 text-center text-sm font-medium text-gray-700 bg-gray-50">
                  {day}
                </th>)}
            </tr>
          </thead>
          <tbody>
            {rooms.map(room => <tr key={room.id} className="border-b hover:bg-gray-50">
                <td className="p-3 text-sm font-medium text-gray-900">
                  <div>
                    <div>{room.name}</div>
                    <div className="text-xs text-gray-500">容纳{room.capacity}人</div>
                  </div>
                </td>
                {days.map((day, index) => <td key={index} className="p-1">
                    {day && <div className={cn("h-10 rounded text-xs flex items-center justify-center cursor-pointer transition-all border", getStatusColor(getBookingStatus(room.id, day)), selectedDate?.toDateString() === day.toDateString() && "ring-2 ring-blue-500 ring-offset-1")} onClick={() => onDateChange(day)}>
                        <div className="text-center">
                          <div className="font-medium">{day.getDate()}</div>
                        </div>
                      </div>}
                  </td>)}
              </tr>)}
          </tbody>
        </table>
      </div>
    </div>;
};
export { CalendarGrid };