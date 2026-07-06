import type { WeekData } from "../../types/timesheet";

const week2: WeekData = {
  weekNumber: 2,
  title: "สัปดาห์ที่ 2",
  dateRange: "27 เม.ย. – 3 พ.ค. 2026",
  totalHours: 32,
  summary:
    "เข้าสู่การจัดวางหน้าเว็บด้วย CSS เริ่มจาก Flexbox และ Box Model ต่อด้วยการใส่สีและพื้นหลัง, CSS Grid และ Typography พร้อมลงมือทำโปรเจกต์แรกคือหน้าเรซูเม่ (resume) ของตัวเอง ทำต่อเนื่องวันละ 1 หน้าจนครบ 4 หน้าภายในสัปดาห์",
  images: ["/images/week-2/week2-01.jpg", "/images/week-2/week2-02.jpg"],
  days: [
    {
      date: "2026-04-27",
      day: "จันทร์",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: [
        "เรียนเรื่อง Flexbox: flex, justify-content, align-items, flex-wrap, gap",
        "เรียนเรื่อง Box Model: width, height, margin, padding, border, box-sizing",
        "เริ่มทำโปรเจกต์ resume หน้าตา 1/4",
      ],
    },
    {
      date: "2026-04-28",
      day: "อังคาร",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: [
        "เรียนเรื่อง Colors & Background: color, background-color, opacity, rgba",
        "ทำโปรเจกต์ resume หน้าตา 2/4",
      ],
    },
    {
      date: "2026-04-29",
      day: "พุธ",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: [
        "เรียนเรื่อง CSS Grid: grid-template-columns, grid-template-rows, gap, span",
        "ทำโปรเจกต์ resume หน้าตา 3/4",
      ],
    },
    {
      date: "2026-04-30",
      day: "พฤหัสบดี",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: [
        "เรียนเรื่อง Typography: font-family, font-size, font-weight, line-height, text-align",
        "ทำโปรเจกต์ resume หน้าตา 4/4",
      ],
    },
    {
      date: "2026-05-01",
      day: "ศุกร์",
      totalHours: 0,
      leaveType: "Public Holiday",
      tasks: [],
      remark: "วันแรงงานแห่งชาติ",
    },
    {
      date: "2026-05-02",
      day: "เสาร์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
    {
      date: "2026-05-03",
      day: "อาทิตย์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
  ],
};

export default week2;
