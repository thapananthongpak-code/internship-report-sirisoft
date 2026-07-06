import type { WeekData } from "../../types/timesheet";

const week1: WeekData = {
  weekNumber: 1,
  title: "สัปดาห์ที่ 1",
  dateRange: "20 – 26 เม.ย. 2026",
  totalHours: 40,
  summary:
    "สัปดาห์แรกของการฝึกงานเป็นการปูพื้นฐาน HTML ตั้งแต่โครงสร้างเอกสาร (DOCTYPE, head, body), การจัดการข้อความและรายการ, การแบ่ง section ของหน้าเว็บด้วย semantic elements, การใส่ลิงก์และรูปภาพ ไปจนถึงการใช้ attribute อย่าง id และ class เพื่อเตรียมพร้อมสำหรับการจัดสไตล์ด้วย CSS ในสัปดาห์ต่อไป",
  images: ["/images/week-1/week1-01.jpg", "/images/week-1/week1-02.jpg"],
  days: [
    {
      date: "2026-04-20",
      day: "จันทร์",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: [
        "เรียนเรื่องโครงสร้าง HTML",
        "DOCTYPE, html, head, body, meta tags",
      ],
    },
    {
      date: "2026-04-21",
      day: "อังคาร",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["เรียนเรื่อง Text & Lists", "h1–h6, p, ul, ol, li, strong, em, span"],
    },
    {
      date: "2026-04-22",
      day: "พุธ",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["เรียนเรื่อง Elements header", "nav, main, section, article, footer"],
    },
    {
      date: "2026-04-23",
      day: "พฤหัสบดี",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["เรียนเรื่อง Links & Images", "a, img, href, src, alt, attribute"],
    },
    {
      date: "2026-04-24",
      day: "ศุกร์",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["เรียนเรื่อง HTML Attributes -> id, class"],
    },
    {
      date: "2026-04-25",
      day: "เสาร์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
    {
      date: "2026-04-26",
      day: "อาทิตย์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
  ],
};

export default week1;
