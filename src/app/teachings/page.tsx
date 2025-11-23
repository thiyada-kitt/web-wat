import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { PageHero } from "@/components/shared";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "คำสอน - วัดอยู่ดีบำรุงธรรม",
  description:
    "คำสอนพุทธธรรม ศีล สมาธิ ปัญญา หลักธรรมสำหรับการดำเนินชีวิตและการปฏิบัติธรรม",
};

const teachingsData = [
  {
    title: "ศีล",
    description:
      "การดูแลกายและใจให้เรียบร้อย เกิดความปลอดภัยต่อตนเองและผู้อื่น",
  },
  {
    title: "สมาธิ",
    description:
      "การฝึกให้ใจตั้งมั่น ไม่หวั่นไหวง่าย เปิดพื้นที่ให้เกิดความสงบ",
  },
  {
    title: "ปัญญา",
    description: "ความเข้าใจตามความเป็นจริง นำพาให้ดับทุกข์ได้ด้วยตนเอง",
  },
];

export default function TeachingsPage() {
  return (
    <div className="bg-[#eeece84c] min-h-screen">
      <Header />

      <main className="relative w-full">
        <PageHero
          title="คำสอน"
          subtitle="คู่มือแห่งธรรมสำหรับผู้แสวงหาความดีงาม"
        />

        <div className="relative w-full bg-[#eeece84c] mt-12 mb-20">
          <div className="max-w-[1440px] mx-auto px-8">
            <div className="flex justify-center">
              <h2 className="font-bold text-[#38332e] text-3xl font-['Inter'] tracking-[0] leading-[normal]">
                คำสอนของพุทธศาสนา
              </h2>
            </div>
            <div className="flex flex-col items-center gap-8 mt-[92px] px-4">
              {teachingsData.map((teaching, index) => (
                <Card
                  key={index}
                  className="w-full max-w-[902px] shadow-[0px_4px_4px_#00000040] border-0"
                >
                  <CardContent className="pt-[26px] pb-[26px] px-[35px]">
                    <div className="font-bold text-[#38332e] text-2xl font-['Inter'] tracking-[0] leading-[normal]">
                      {teaching.title}
                    </div>
                    <div className="mt-[21px] font-['Inter'] font-normal text-[#7c736a] text-base tracking-[0] leading-[normal]">
                      {teaching.description}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Additional Teaching Content
            <div className="max-w-[902px] mx-auto mt-16 px-4">
              <Card className="shadow-[0px_4px_4px_#00000040] border-0">
                <CardContent className="p-8">
                  <h3 className="font-bold text-[#38332e] text-2xl font-['Inter'] mb-4">
                    การปฏิบัติธรรม
                  </h3>
                  <p className="font-normal text-[#7c736a] text-base font-['Inter'] mb-4">
                    การปฏิบัติธรรมคือการนำคำสอนของพระพุทธเจ้ามาใช้ในชีวิตประจำวัน
                    เพื่อพัฒนาจิตใจให้สงบ มีสติ และเข้าใจในสัจธรรมของชีวิต
                  </p>
                  <p className="font-normal text-[#7c736a] text-base font-['Inter']">
                    ทางวัดอยู่ดีบำรุงธรรมเปิดโอกาสให้ผู้สนใจได้มาศึกษาและปฏิบัติธรรม
                    พร้อมคำแนะนำจากพระอาจารย์ที่มีประสบการณ์
                  </p>
                </CardContent>
              </Card>
            </div> */}

            <div className="flex justify-center mt-[100px] px-4">
              <div className="max-w-[682px]">
                <div className="font-bold text-[#38332e] text-2xl font-['Inter'] tracking-[0] leading-[normal] text-center">
                  ธรรมะไม่ใช่เรื่องไกลตัว
                  แต่เป็นสิ่งที่ช่วยให้เราใช้ชีวิตอย่างเข้าใจมากขึ้น
                </div>
                <div className="mt-3 text-center font-bold text-[#7c736a] text-base font-['Inter'] tracking-[0] leading-[normal]">
                  - พระพุทธวจนะ
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
