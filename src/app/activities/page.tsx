import type { Metadata } from "next";
import { CalendarIcon, ClockIcon, MapPinIcon, UsersIcon } from "lucide-react";
import { Header, Footer } from "@/components/layout";
import { PageHero } from "@/components/shared";

export const metadata: Metadata = {
  title: "กิจกรรมและพิธีกรรม - วัดอยู่ดีบำรุงธรรม",
  description:
    "กิจกรรมธรรมะและพิธีกรรมต่างๆ ที่จัดขึ้นในวัดอยู่ดีบำรุงธรรม ร่วมทำบุญและปฏิบัติธรรม",
};
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const activities = [
  {
    title: "พิธีบำเพ็ญกุศลวันพระ",
    date: "15 ธันวาคม 2568",
    time: "06:00 - 12:00 น.",
    location: "อุโบสถ",
    capacity: "เปิดให้ทุกท่าน",
    description: "ร่วมทำบุญตักบาตร สวดมนต์ ฟังธรรม และปฏิบัติธรรมในวันพระ",
    badge: "พิธีกรรม",
  },
  {
    title: "บรรยายธรรมพิเศษ: การดำเนินชีวิตอย่างมีสติ",
    date: "22 ธันวาคม 2568",
    time: "08:00 - 17:00 น.",
    location: "ศาลาการเปรียญ",
    capacity: "จำกัด 50 ท่าน",
    description:
      "พระอาจารย์ธรรมรัตน์บรรยายธรรมเรื่องการนำสติมาใช้ในชีวิตประจำวัน",
    badge: "บรรยายธรรม",
  },
  {
    title: "งานกฐินสามัคคี",
    date: "1-3 มกราคม 2569",
    time: "ทั้งวัน",
    location: "บริเวณวัด",
    capacity: "เปิดให้ทุกท่าน",
    description:
      "พิธีทอดกฐินประจำปี ร่วมทำบุญและสร้างสามัคคีธรรมกับพี่น้องพุทธศาสนิกชน",
    badge: "งานประเพณี",
  },
];

export default function ActivitiesPage() {
  return (
    <div className="bg-white min-h-screen">
      <Header />

      <main className="relative w-full">
        <PageHero
          title="กิจกรรมและพิธีกรรม"
          subtitle="ร่วมกิจกรรมธรรมะและพัฒนาจิตใจไปกับเรา"
        />

        <div className="w-full bg-[#eeece84c] py-16">
          <div className="max-w-[1440px] mx-auto px-8">
            <div className="max-w-[906px] mx-auto">
              <div className="mb-12">
                <h2 className="font-bold text-[#38332e] text-3xl font-['Inter'] mb-4">
                  กิจกรรมที่กำลังจะมาถึง
                </h2>
                <p className="font-bold text-[#7c736a] text-base font-['Inter']">
                  ติดตามกิจกรรมและงานบุญต่างๆ ของวัด
                  ร่วมเป็นส่วนหนึ่งในการปฏิบัติธรรม
                </p>
              </div>

              <div className="flex flex-col gap-6">
                {activities.map((activity, index) => (
                  <Card
                    key={index}
                    className="bg-white rounded-xl shadow-[0px_4px_4px_#00000040] border-0"
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-start justify-between">
                          <h3 className="font-bold text-[#38332e] text-2xl font-['Inter']">
                            {activity.title}
                          </h3>
                        </div>

                        <Badge className="w-fit bg-[#f9b11f] hover:bg-[#f9b11f] text-white rounded-[30px] px-3 py-1 font-bold text-xs font-['Inter']">
                          {activity.badge}
                        </Badge>

                        <div className="grid grid-cols-2 gap-4 mt-2">
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="w-4 h-4 text-[#7c736a]" />
                            <span className="font-normal text-[#7c736a] text-base font-['Inter']">
                              {activity.date}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <ClockIcon className="w-4 h-4 text-[#7c736a]" />
                            <span className="font-normal text-[#7c736a] text-base font-['Inter']">
                              {activity.time}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <MapPinIcon className="w-4 h-4 text-[#7c736a]" />
                            <span className="font-normal text-[#7c736a] text-base font-['Inter']">
                              {activity.location}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <UsersIcon className="w-4 h-4 text-[#7c736a]" />
                            <span className="font-normal text-[#7c736a] text-base font-['Inter']">
                              {activity.capacity}
                            </span>
                          </div>
                        </div>

                        <p className="font-normal text-[#7c736a] text-base font-['Inter'] mt-2">
                          {activity.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
