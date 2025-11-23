import { MapPinIcon } from "lucide-react";
import { FacebookIcon } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="w-full bg-[#eeece8] py-16">
      <div className="max-w-[1440px] mx-auto px-8 flex justify-center">
        <div className="flex flex-col md:flex-row gap-12 w-full md:justify-center">
          <div>
            <h3 className="font-bold text-[#38332e] text-lg font-['Inter'] mb-4">
              วัดอยู่ดีบำรุงธรรม
            </h3>
            <p className="font-bold text-[#7c736a] text-sm font-['Inter']">
              สถานที่ฝึกฝนจิตใจ เจริญวิปัสสนากรรมฐาน
              และปฏิบัติธรรมเพื่อความสงบสุขภายใน
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#38332e] text-lg font-['Inter'] mb-4">
              ติดต่อเรา
            </h3>
            <div className="flex items-start gap-2 mb-4">
              <MapPinIcon className="w-4 h-4 text-[#7c736a] mt-0.5 flex-shrink-0" />
              <p className="font-bold text-[#7c736a] text-sm font-['Inter']">
                45 หมู่ 1 ถ. เพิ่มสิน แขวงออเงิน เขตสายไหม กรุงเทพมหานคร 10220
              </p>
            </div>
            <div className="flex items-center">
              <FacebookIcon className="w-6 h-6 text-[#7c736a] mr-2" />
              <p className="font-bold text-[#7c736a] text-sm font-['Inter']">
                วัดอยู่ดีบำรุงธรรม &quot;ออเงิน&quot; ถนนเพิ่มสิน แขวงออเงิน
                เขตสายไหม กรุงเทพมหานคร
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[#38332e] text-lg font-['Inter'] mb-4">
              เวลาเปิด - เวลาปิด
            </h3>
            <p className="font-bold text-[#7c736a] text-sm font-['Inter'] mb-2">
              เปิดทุกวัน
            </p>
            <p className="font-bold text-[#7c736a] text-sm font-['Inter']">
              เวลา 06:00 - 18:00 น.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
