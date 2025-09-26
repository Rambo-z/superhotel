// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button, Badge, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { Edit, Trash2, Phone, User, Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';

const BookingList = ({
  bookings,
  rooms,
  onUpdateStatus
}) => {
  const getStatusBadge = status => {
    switch (status) {
      case 'booked':
        return <Badge className="bg-orange-500 hover:bg-orange-600">已预订</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">已取消</Badge>;
      case 'completed':
        return <Badge className="bg-green-500 hover:bg-green-600">已完成</Badge>;
      default:
        return <Badge variant="outline">未知</Badge>;
    }
  };
  const getRoomName = roomId => {
    const room = rooms.find(r => r.id === roomId);
    return room ? room.name : '未知包厢';
  };
  const getTimeSlotLabel = timeSlot => {
    switch (timeSlot) {
      case 'lunch':
        return '午市 (11:00-14:00)';
      case 'dinner':
        return '晚市 (17:00-21:00)';
      default:
        return timeSlot;
    }
  };
  return <div className="space-y-4">
      {bookings.map(booking => <Card key={booking.id} className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{getRoomName(booking.roomId)}</CardTitle>
              {getStatusBadge(booking.status)}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{booking.date}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-2" />
                <span>{getTimeSlotLabel(booking.timeSlot)}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <User className="h-4 w-4 mr-2" />
                <span>{booking.customerName}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Phone className="h-4 w-4 mr-2" />
                <span>{booking.customerPhone}</span>
              </div>
              {booking.notes && <div className="text-sm text-gray-600">
                  <span className="font-medium">备注：</span>
                  {booking.notes}
                </div>}
            </div>
            
            {booking.status === 'booked' && <div className="flex space-x-2 mt-4">
                <Button size="sm" variant="outline" onClick={() => onUpdateStatus(booking.id, 'completed')} className="flex items-center space-x-1">
                  <CheckCircle className="h-3 w-3" />
                  <span>标记完成</span>
                </Button>
                <Button size="sm" variant="outline" onClick={() => onUpdateStatus(booking.id, 'cancelled')} className="flex items-center space-x-1 text-red-600 hover:text-red-700">
                  <XCircle className="h-3 w-3" />
                  <span>取消预订</span>
                </Button>
              </div>}
          </CardContent>
        </Card>)}
    </div>;
};
export { BookingList };