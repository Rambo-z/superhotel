// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button, Input, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Calendar, Popover, PopoverContent, PopoverTrigger } from '@/components/ui';
// @ts-ignore;
import { CalendarIcon } from 'lucide-react';
// @ts-ignore;
import { cn } from '@/lib/utils';

import { useForm } from 'react-hook-form';
import { format } from 'date-fns';
const BookingForm = ({
  rooms,
  onSubmit
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: {
      errors
    }
  } = useForm();
  const [date, setDate] = React.useState(new Date());
  const timeSlots = [{
    value: 'lunch',
    label: '午市 (11:00-14:00)'
  }, {
    value: 'dinner',
    label: '晚市 (17:00-21:00)'
  }];
  const handleFormSubmit = data => {
    onSubmit({
      ...data,
      date: format(date, 'yyyy-MM-dd'),
      status: 'booked',
      createdAt: new Date().toISOString()
    });
  };
  return <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div>
        <Label className="text-sm font-medium text-gray-700">选择包厢</Label>
        <Select onValueChange={value => setValue('roomId', value)}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="请选择包厢" />
          </SelectTrigger>
          <SelectContent>
            {rooms.map(room => <SelectItem key={room.id} value={room.id}>
                {room.name} (容纳{room.capacity}人)
              </SelectItem>)}
          </SelectContent>
        </Select>
        {errors.roomId && <p className="text-sm text-red-600 mt-1">请选择包厢</p>}
      </div>

      <div>
        <Label className="text-sm font-medium text-gray-700">预订日期</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className={cn("w-full justify-start text-left font-normal mt-1", !date && "text-muted-foreground")}>
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, "yyyy年MM月dd日") : "选择日期"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
          </PopoverContent>
        </Popover>
      </div>

      <div>
        <Label className="text-sm font-medium text-gray-700">时间段</Label>
        <Select onValueChange={value => setValue('timeSlot', value)}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="请选择时间段" />
          </SelectTrigger>
          <SelectContent>
            {timeSlots.map(slot => <SelectItem key={slot.value} value={slot.value}>
                {slot.label}
              </SelectItem>)}
          </SelectContent>
        </Select>
        {errors.timeSlot && <p className="text-sm text-red-600 mt-1">请选择时间段</p>}
      </div>

      <div>
        <Label htmlFor="customerName" className="text-sm font-medium text-gray-700">
          客户姓名
        </Label>
        <Input id="customerName" {...register('customerName', {
        required: '请输入客户姓名'
      })} placeholder="请输入客户姓名" className="mt-1" />
        {errors.customerName && <p className="text-sm text-red-600 mt-1">{errors.customerName.message}</p>}
      </div>

      <div>
        <Label htmlFor="customerPhone" className="text-sm font-medium text-gray-700">
          联系电话
        </Label>
        <Input id="customerPhone" {...register('customerPhone', {
        required: '请输入联系电话',
        pattern: {
          value: /^1[3-9]\d{9}$/,
          message: '请输入正确的手机号'
        }
      })} placeholder="请输入联系电话" className="mt-1" />
        {errors.customerPhone && <p className="text-sm text-red-600 mt-1">{errors.customerPhone.message}</p>}
      </div>

      <div>
        <Label htmlFor="notes" className="text-sm font-medium text-gray-700">
          备注信息
        </Label>
        <Input id="notes" {...register('notes')} placeholder="选填：特殊需求或备注" className="mt-1" />
      </div>

      <Button type="submit" className="w-full">
        提交预订
      </Button>
    </form>;
};
export { BookingForm };