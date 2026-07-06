import type { WeekData } from "../../types/timesheet";

const week6: WeekData = {
  weekNumber: 6,
  title: "สัปดาห์ที่ 6",
  dateRange: "25 – 31 พ.ค. 2026",
  totalHours: 40,
  summary:
    "สัปดาห์นี้เปลี่ยนมาเรียน Tailwind CSS ตั้งแต่การติดตั้งไปจนถึงการใช้งาน utility class ด้านระยะห่าง สี พื้นหลัง ขอบ และระบบ Flexbox/Grid พร้อมนำเสนอ Learning Report ประจำเดือนแรกให้พี่เลี้ยง",
  images: ["/images/week-6/week6-01.jpg", "/images/week-6/week6-02.jpg"],
  days: [
    {
      date: "2026-05-25",
      day: "จันทร์",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["ติดตั้ง Tailwind CSS", "npm install -D tailwindcss@3"],
    },
    {
      date: "2026-05-26",
      day: "อังคาร",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["นำเสนอ Learning Report ประจำเดือนที่ 1"],
    },
    {
      date: "2026-05-27",
      day: "พุธ",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["เรียนเรื่อง Tailwind CSS: padding, margin, width, font-family, font-size, font-weight (นำเสนอ)"],
    },
    {
      date: "2026-05-28",
      day: "พฤหัสบดี",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["เรียนเรื่อง Tailwind CSS: color, background-color, border-radius, border-color (นำเสนอ)"],
    },
    {
      date: "2026-05-29",
      day: "ศุกร์",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["เรียนเรื่อง Tailwind CSS: flex, flex-wrap, gap, grid-column, grid-row (นำเสนอ)"],
    },
    {
      date: "2026-05-30",
      day: "เสาร์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
    {
      date: "2026-05-31",
      day: "อาทิตย์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
  ],
};

export default week6;
