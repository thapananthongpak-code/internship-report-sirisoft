import type { WeekData } from "../../types/timesheet";

const week7: WeekData = {
  weekNumber: 7,
  title: "สัปดาห์ที่ 7",
  dateRange: "1 – 7 มิ.ย. 2026",
  totalHours: 18,
  summary:
    "สัปดาห์นี้เริ่มเรียน React เรื่อง Props สำหรับส่งข้อมูลระหว่าง Component ต่อด้วย Git Workflow สำหรับการทำงานร่วมกันเป็นทีม",
  images: ["/images/week-7/week7-01.jpg", "/images/week-7/week7-02.jpg"],
  days: [
    {
      date: "2026-06-01",
      day: "จันทร์",
      totalHours: 0,
      leaveType: "Public Holiday",
      tasks: [],
    },
    {
      date: "2026-06-02",
      day: "อังคาร",
      totalHours: 0,
      leaveType: "Unpaid Leave",
      tasks: [],
      remark: "ลากิจ",
    },
    {
      date: "2026-06-03",
      day: "พุธ",
      totalHours: 0,
      leaveType: "Public Holiday",
      tasks: [],
      remark: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา",
    },
    {
      date: "2026-06-04",
      day: "พฤหัสบดี",
      timeIn: "09:00",
      timeOut: "19:00",
      breakHours: 1,
      totalHours: 9,
      tasks: ["เรียนเรื่อง Props"],
    },
    {
      date: "2026-06-05",
      day: "ศุกร์",
      timeIn: "09:00",
      timeOut: "19:00",
      breakHours: 1,
      totalHours: 9,
      tasks: ["เรียนเรื่อง Props (ต่อเนื่อง)", "เรียนเรื่อง Git Workflow"],
    },
    {
      date: "2026-06-06",
      day: "เสาร์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
    {
      date: "2026-06-07",
      day: "อาทิตย์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
  ],
};

export default week7;
