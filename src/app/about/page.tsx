import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { PageHero } from "@/components/shared";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "เกี่ยวกับวัด - วัดอยู่ดีบำรุงธรรม",
  description:
    "ประวัติและข้อมูลเกี่ยวกับวัดอยู่ดีบำรุงธรรม สังกัดคณะสงฆ์ฝ่ายมหานิกาย แขวงอ่อนนุช เขตสายไหม กรุงเทพมหานคร",
};

const templeImages = [
  { src: "/image-4.png", alt: "Temple atmosphere 1" },
  { src: "/image-5.png", alt: "Temple atmosphere 2" },
  { src: "/image-6.png", alt: "Temple atmosphere 3" },
];

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      <Header />

      <main className="relative w-full">
        <PageHero title="เกี่ยวกับวัด" />

        {/* History Section */}
        <div className="w-full py-24 bg-[#eeece84c]">
          <div className="max-w-[1440px] mx-auto px-8">
            <h2 className="font-bold text-[#38332e] text-3xl font-['Inter']  text-center mb-6 text-left">
              ประวัติวัดอยู่ดีบำรุงธรรม
            </h2>
            <Card className="max-w-[902px] mx-auto shadow-[0px_4px_4px_#00000040]">
              <CardContent className="p-12 text-left">
                <p className="font-bold text-[#7c736a] text-base font-['Inter'] mb-6">
                  วัดอยู่ดีบำรุงธรรม เป็นวัดราษฎร์สังกัดคณะสงฆ์ฝ่ายมหานิกาย ตั้งอยู่ในแขวงออเงิน เขตสายไหม กรุงเทพมหานคร มีที่ดินตั้งวัดเนื้อที่
                  13 ไร่ 3 งาน 44 ตารางวา
                </p>

                <p className="font-bold text-[#7c736a] text-base font-['Inter'] mb-6">
                  วัดอยู่ดีบำรุงธรรม ไม่ปรากฏหลักฐานว่าใครเป็นผู้สร้าง
                  สันนิษฐานว่าสร้างประมาณ พ.ศ. 2441
                  เดิมวัดนี้มีชื่อว่า วัดออเงิน ซึ่งคงขนานนามตามภูมิประเทศที่ตั้งวัด
                  ต่อมาได้มีผู้มีจิตศรัทธาได้ถวายที่ดินเพิ่มเติม คือ คุณพ่ออยู่
                  คุณแม่ดี เพื่อขยายบริเวณวัดให้กว้างขวางกว่าเดิม
                  คณะกรรมการวัดในสมัยนั้น ได้เปลี่ยนชื่อ วัดออเงิน เป็น
                  "วัดอยู่ดีบำรุงธรรม" ตามชื่อของท่านทั้ง 2
                  ตั้งแต่บัดนั้นเป็นต้นมา
                  วัดได้รับพระราชทานวิสุงคามสีมาเมื่อวันที่ 24 มีนาคม พ.ศ. 2512
                </p>

                <p className="font-bold text-[#7c736a] text-base font-['Inter']">
                  อาคารเสนาสนะในวัด ได้แก่ อุโบสถกว้าง 8.50 เมตร ยาว 16 เมตร
                  กุฏิสงฆ์จำนวน 7 หลัง หอสวดมนต์กว้าง 13.75 เมตร ยาว 22 เมตร
                  สร้างเมื่อ พ.ศ. 2523 ศาลาการเปรียญกว้าง 13.50 เมตร ยาว 29 เมตร
                  สร้างเมื่อ พ.ศ.
                  2500 วัดพระพุทธรูปศักดิสิทธิ์ประจำวัดชื่อว่า หลวงพ่อสัมฤทธิ์ มีขนาดหน้าตัก
                  29 นิ้ว ประดิษฐานอยู่บนหอสวดมนต์ ซึ่งมีหลักฐานเชื่อกันต่อ ๆ
                  กันมาว่า เป็นพระพุทธรูปที่ได้สร้างในสมัยอยุธยาตอนต้น
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Temple Images Gallery */}
        <div className="w-full py-4 bg-[#eeece84c]">
          <div className="max-w-[1440px] mx-auto px-8 mb-20">
            <h2 className="font-bold text-[#38332e] text-3xl font-['Inter'] text-center mb-12">
              ภาพบรรยากาศภายในวัด
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[900px] mx-auto">
              <img
                className="w-full h-48 rounded-lg object-cover"
                alt={templeImages[0].alt}
                src={templeImages[0].src}
              />
              <img
                className="w-full h-48 rounded-lg object-cover"
                alt={templeImages[1].alt}
                src={templeImages[1].src}
              />
              <img
                className="w-full h-48 rounded-lg object-cover md:col-span-2"
                alt={templeImages[2].alt}
                src={templeImages[2].src}
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
