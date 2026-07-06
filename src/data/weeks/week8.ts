import type { WeekData } from "../../types/timesheet";

const week8: WeekData = {
  weekNumber: 8,
  title: "สัปดาห์ที่ 8",
  dateRange: "8 – 16 มิ.ย. 2026",
  totalHours: 43.5,
  summary:
    "สัปดาห์สุดท้ายของการฝึกงานเน้นเรียน React Hook อย่าง useState และ useEffect ตั้งแต่การรับส่งค่า props ระหว่าง Parent และ Child การคำนวณค่าจาก props การสร้างและเปรียบเทียบ Component ไปจนถึงการใช้ useEffect ตรวจจับการเปลี่ยนแปลงของ state เพื่อควบคุมการแสดงผลของ Element",
  images: ["/images/week-8/week8-01.jpg", "/images/week-8/week8-02.jpg"],
  days: [
    {
      date: "2026-06-08",
      day: "จันทร์",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: [
        "เรียนเรื่อง React Hook – useState",
        "การรับส่งค่า props ระหว่าง Component (Parent และ Child) พร้อมนำเสนอ",
      ],
    },
    {
      date: "2026-06-09",
      day: "อังคาร",
      timeIn: "09:00",
      timeOut: "19:00",
      breakHours: 1,
      totalHours: 9,
      tasks: [
        "เรียนเรื่อง React Hook – useState (ต่อเนื่อง)",
        "สร้างตัวแปร props ทดลองส่งค่าไปยัง component ลูก (นำเสนอ)",
        "นำค่า props มาคำนวณ (นำเสนอ 1/2)",
        "ตั้งเงื่อนไขแสดงผลตามค่าที่ได้รับ (นำเสนอ 1/2)",
        "ฝึกตั้งชื่อ component ให้เหมาะสม (นำเสนอ)",
      ],
    },
    {
      date: "2026-06-10",
      day: "พุธ",
      timeIn: "09:00",
      timeOut: "20:00",
      breakHours: 1,
      totalHours: 10,
      tasks: [
        "เรียนเรื่อง React Hook – useState (ต่อเนื่อง)",
        "นำค่า props มาคำนวณ (นำเสนอ 2/2)",
        "ตั้งเงื่อนไขแสดงผลตามค่าที่ได้รับ (นำเสนอ 2/2)",
        "สร้าง Component ใหม่เพื่อเปรียบเทียบกับ Component เดิมและตรวจสอบความแตกต่าง (นำเสนอ 1/2)",
      ],
    },
    {
      date: "2026-06-11",
      day: "พฤหัสบดี",
      timeIn: "09:00",
      timeOut: "18:30",
      breakHours: 1,
      totalHours: 8.5,
      tasks: [
        "เรียนเรื่อง React Hook – useState (Voice over)",
        "สร้าง Component ใหม่เพื่อเปรียบเทียบกับ Component เดิมและตรวจสอบความแตกต่าง (นำเสนอ 2/2)",
      ],
    },
    {
      date: "2026-06-12",
      day: "ศุกร์",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: [
        "เรียนเรื่อง React Hook – useEffect",
        "ใช้ useEffect ตรวจจับการเปลี่ยนแปลงของ Function",
        "กำหนด State ให้เปลี่ยนแปลงและสั่งให้ Function ทำงานกับ Element เช่น เปิด/ปิด",
      ],
    },
    {
      date: "2026-06-13",
      day: "เสาร์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
    {
      date: "2026-06-14",
      day: "อาทิตย์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
    {
      date: "2026-06-15",
      day: "จันทร์",
      totalHours: 0,
      leaveType: "Unpaid Leave",
      tasks: [],
      remark: "ลากิจ",
    },
    {
      date: "2026-06-16",
      day: "อังคาร",
      totalHours: 0,
      leaveType: "Unpaid Leave",
      tasks: [],
      remark: "ลากิจ",
    },
  ],
};

export default week8;
