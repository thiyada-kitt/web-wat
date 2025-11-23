import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { PageHero } from "@/components/shared";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "ติดต่อเรา - วัดอยู่ดีบำรุงธรรม",
  description:
    "ข้อมูลติดต่อวัดอยู่ดีบำรุงธรรม ที่อยู่ เบอร์โทร เวลาทำการ และแผนที่ตั้งวัด",
};

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      <Header />

      <main className="relative w-full">
        <PageHero
          title="ติดต่อเรา"
          subtitle="เราพร้อมให้บริการและตอบคำถามของท่าน"
        />

        <div className="w-full py-16 px-8 bg-[#eeece84c]">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="font-bold text-black text-[32px] font-['Inter'] mb-4">
              ข้อมูลติดต่อ
            </h2>
            <p className="font-bold text-[#7c736a] text-sm font-['Inter'] mb-12 max-w-[600px]">
              หากท่านมีคำถามหรือต้องการข้อมูลเพิ่มเติม
              สามารถติดต่อเราได้ตามช่องทางด้านล่าง
            </p>

            <div className="flex flex-col md:flex-row gap-8">
              <Card className="w-full md:w-[400px] shadow-[0px_4px_4px_#00000040]">
                <CardContent className="p-6 flex flex-col gap-6">
                  <div>
                    <h3 className="font-bold text-[#38332e] text-base font-['Inter'] mb-2">
                      ที่อยู่
                    </h3>
                    <p className="font-bold text-[#7c736a] text-sm font-['Inter']">
                      45 หมู่ 1 ถ. เพิ่มสิน แขวงออเงิน เขตสายไหม
                      <br />
                      กรุงเทพมหานคร 10220
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-[#38332e] text-base font-['Inter'] mb-2">
                      เวลาทำการ
                    </h3>
                    <p className="font-bold text-[#7c736a] text-sm font-['Inter']">
                      เปิดทุกวัน
                      <br />
                      เวลา 06:00 - 18:00 น.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-[#38332e] text-base font-['Inter'] mb-2">
                      ช่องทางติดต่อ
                    </h3>
                    <p className="font-bold text-[#7c736a] text-sm font-['Inter']">
                      Facebook: วัดอยู่ดีบำรุงธรรม
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="flex-1 shadow-[0px_4px_4px_#00000040]">
                <CardContent className="p-8">
                  {/* Embed Google Maps centered on the temple address */}
                  <div className="w-full h-[481px] bg-gray-200 rounded-lg overflow-hidden">
                    {
                      // Address used to center the map — update if needed
                    }
                    <iframe
                      title="วัดอยู่ดีบำรุงธรรม - แผนที่"
                      src={`https://www.google.com/maps?q=${encodeURIComponent(
                        "45 หมู่ 1 ถ. เพิ่มสิน แขวงออเงิน เขตสายไหม กรุงเทพมหานคร 10220"
                      )}&z=15&output=embed`}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  <div className="mt-3">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        "45 หมู่ 1 ถ. เพิ่มสิน แขวงออเงิน เขตสายไหม กรุงเทพมหานคร 10220"
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-[#7c736a] font-bold underline"
                    >
                      เปิดใน Google Maps
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Additional Info Section */}
            <div className="mt-16">
              <Card className="shadow-[0px_4px_4px_#00000040]">
                <CardContent className="p-8">
                  <h3 className="font-bold text-[#38332e] text-2xl font-['Inter'] mb-4">
                    วิธีการเดินทาง
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-[#38332e] text-base font-['Inter'] mb-2">
                        รถยนต์ส่วนตัว
                      </h4>
                      <p className="font-normal text-[#7c736a] text-sm font-['Inter']">
                        สามารถเดินทางมาได้โดยใช้ถนนเพิ่มสิน เขตสายไหม
                        กรุงเทพมหานคร มีที่จอดรถกว้างขวางสำหรับผู้มาร่วมงานบุญ
                      </p>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#38332e] text-base font-['Inter'] mb-2">
                        รถโดยสารประจำทาง
                      </h4>
                      <p className="font-normal text-[#7c736a] text-sm font-['Inter']">
                        สายรถที่ผ่าน: 52, 95, 136 ลงป้ายออเงิน
                        แล้วเดินเข้ามาอีกประมาณ 500 เมตร
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
