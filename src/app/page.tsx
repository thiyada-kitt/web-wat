"use client";
import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";
import containsProfanity from "@/lib/profanity";
const initialReviews = [
  "สถานที่สะอาด กว้างขวาง เหมาะกับการทำบุญ",
  "มีโอกาสได้ไปไหว้พระและของพร บรรยากาศวัดกว้างขวาง มีร้านค้าและมีบ่อปลาด้วย",
  "วัดสงบร่มเย็นดี เปิด 24 ชั่วโมง สะดวกเวลาไหนก็มาทำบุญได้ครับ",
  "พระอาจารย์เมตตา ให้คำแนะนำดีมาก ประทับใจ",
  "มีที่จอดรถกว้างขวาง เดินทางสะดวก",
  "กิจกรรมวัดหลากหลาย ได้ร่วมบุญบ่อยครั้ง",
  "บรรยากาศสงบ เหมาะกับการปฏิบัติธรรม",
  "สถานที่สะอาด กว้างขวาง เหมาะกับการทำบุญ",
  "มีโอกาสได้ไปไหว้พระและของพร บรรยากาศวัดกว้างขวาง มีร้านค้าและมีบ่อปลาด้วย",
];

export default function HomePage() {
  // reviews in state so we can append new reviews
  const [reviewsState, setReviewsState] = useState<string[]>(initialReviews);
  const [current, setCurrent] = useState(0);
  const groupSize = 3;
  const totalGroups = Math.ceil(reviewsState.length / groupSize);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % totalGroups);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Prepare 3 reviews for current group, loop if needed
  const start = current * groupSize;
  let group = reviewsState.slice(start, start + groupSize);
  if (group.length < groupSize) {
    group = group.concat(reviewsState.slice(0, groupSize - group.length));
  }

  // Review input state
  const [reviewText, setReviewText] = useState("");

  // Toast state for the review form (top-right)
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState<"error" | "success">("error");

  const showAlert = (msg: string, isSuccess = false) => {
    setAlertMessage(msg);
    setAlertType(isSuccess ? "success" : "error");
    setAlertVisible(true);
    window.setTimeout(() => setAlertVisible(false), 3000);
  };

  // profanity detection moved to shared helper (src/lib/profanity.ts)

  // Handle review submission with profanity check
  const handleReviewSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = reviewText.trim();
    if (!trimmed) return;

    if (containsProfanity(trimmed)) {
      showAlert("ข้อความมีคำไม่เหมาะสม", false);
      return;
    }

    // POST the review to our API which will forward it to Google Sheets (webhook)
    (async () => {
      try {
        const res = await fetch("/api/reviews", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: trimmed,
            timestamp: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error("Failed to save review");
        // On success: add review locally and show toast
        setReviewsState((prev) => [trimmed, ...prev]);
        setReviewText("");
        showAlert("ส่งรีวิวแล้ว", true);
        // Reset carousel to first group so user sees new review
        setCurrent(0);
      } catch (err) {
        console.error(err);
        showAlert("ไม่สามารถบันทึกรีวิวได้ ขอลองอีกครั้ง", false);
      }
    })();
  };

  return (
    <div className="bg-white overflow-hidden w-full min-h-screen">
      <Header />

      {/* Toast alert for reviews */}
      {alertVisible && (
        <div className="fixed top-4 right-4 z-50">
          <div
            className={`${
              alertType === "success" ? "bg-green-500" : "bg-red-500"
            } text-white px-4 py-2 rounded shadow`}
          >
            {alertMessage}
          </div>
        </div>
      )}

      <main className="relative w-full pt-16">
        {/* Hero Section */}
        <section className="relative w-full h-[500px] bg-[#0000004c]">
          <img
            className="absolute inset-0 w-full h-full object-cover"
            alt="Temple background"
            src="/image-1-5.png"
          />
          <div className="absolute inset-0 bg-[#0000004c]" />
          <div className="relative flex flex-col items-center justify-center h-full px-4">
            <div className="flex flex-col items-center gap-6 max-w-[545px] w-full">
              <h1 className="font-['Inter'] font-bold text-white text-5xl tracking-[0] leading-normal text-center">
                วัดอยู่ดีบำรุงธรรม
              </h1>
              <p className="font-['Inter'] font-bold text-white text-xl tracking-[0] leading-normal text-center">
                สถานที่ฝึกฝนจิตใจ ปฏิบัติธรรม เพื่อความสงบสุขภายใน
              </p>
              <div className="flex gap-7 mt-4">
                <Button
                  asChild
                  className="w-[141px] h-11 bg-[#f9b11f] hover:bg-[#e0a01e] shadow-[0px_4px_4px_#00000040] rounded-lg font-['Inter'] font-bold text-white text-sm"
                >
                  <Link href="/donate">ร่วมทำบุญ</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-[141px] h-11 bg-[#ffffff26] hover:bg-[#ffffff33] border border-solid border-white shadow-[0px_4px_4px_#00000040] backdrop-blur-[2px] rounded-lg font-['Inter'] font-bold text-white text-sm"
                >
                  <Link href="/activities">ดูกิจกรรม</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Welcome Section */}
        <section className="flex items-center justify-center py-16 px-4">
          <div className="max-w-[853px] w-full flex flex-col items-center gap-6">
            <h2 className="font-['Inter'] font-bold text-[#38332e] text-3xl tracking-[0] leading-[normal] text-center mt-6">
              ยินดีต้อนรับสู่วัดอยู่ดีบำรุงธรรม
            </h2>
            <p className="font-['Inter'] font-bold text-[#7c736a] text-base text-center tracking-[0] leading-[normal] mb-6">
              วัดของเราเป็นสถานที่ที่เปิดกว้างสำหรับทุกคนที่ต้องการศึกษาและปฏิบัติธรรม
              ไม่ว่าจะเป็นการเข้าร่วมพิธีบูชาเพื่อกุศล การฟังธรรม
              หรือการฝึกสมาธิและวิปัสสนา
              เรายินดีต้อนรับทุกท่านด้วยความเมตตาและความอบอุ่น
            </p>
          </div>
        </section>

        {/* Quick Links Section */}
        <section className="w-full py-16 bg-[#eeece84c] mt-6">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="shadow-[0px_4px_4px_#00000040] border-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col gap-4">
                  <img
                    src="/image-1.1.png"
                    alt="วัดอยู่ดีบำรุงธรรม"
                    className="w-full h-40 object-cover rounded-lg mb-2"
                  />

                  <h3 className="font-bold text-[#38332e] text-lg font-['Inter']">
                    ประวัติวัด
                  </h3>
                  <p className="font-normal text-[#7c736a] text-base font-['Inter']">
                    เรียนรู้ประวัติความเป็นมาของวัด พระอาจารย์ใหญ่ และ
                    ภารกิจในการเผยแพร่พระพุทธศาสนา
                  </p>
                  <Button
                    asChild
                    className="w-full bg-[#eeece84c] hover:bg-[#eeece8] text-[#38332e] shadow-[0px_4px_4px_#00000040]"
                  >
                    <Link href="/about">อ่านเพิ่มเติม</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-[0px_4px_4px_#00000040] border-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col gap-4">
                  <img
                    src="/image-1.2.png"
                    alt="วัดอยู่ดีบำรุงธรรม"
                    className="w-full h-40 object-cover rounded-lg mb-2"
                  />
                  <h3 className="font-bold text-[#38332e] text-lg font-['Inter']">
                    กิจกรรมและพิธีกรรม
                  </h3>
                  <p className="font-normal text-[#7c736a] text-base font-['Inter']">
                    ร่วมกิจกรรมปฏิบัติธรรม พิธีทำบุญ และงานประเพณีต่างๆ ของวัด
                  </p>
                  <Button
                    asChild
                    className="w-full bg-[#eeece84c] hover:bg-[#eeece8] text-[#38332e] shadow-[0px_4px_4px_#00000040]"
                  >
                    <Link href="/activities">ดูกิจกรรมทั้งหมด</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-[0px_4px_4px_#00000040] border-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col gap-4">
                  <img
                    src="/image-1.3.png"
                    alt="วัดอยู่ดีบำรุงธรรม"
                    className="w-full h-40 object-cover rounded-lg mb-2"
                  />
                  <h3 className="font-bold text-[#38332e] text-lg font-['Inter']">
                    ร่วมบุญสร้างวัด
                  </h3>
                  <p className="font-normal text-[#7c736a] text-base font-['Inter']">
                    ร่วมบุญสร้างวัดและสนับสนุนการพัฒนาวัดอยู่ดีบำรุงธรรม
                  </p>
                  <Button
                    asChild
                    className="w-full bg-[#f9b11f] hover:bg-[#e0a01e] text-white shadow-[0px_4px_4px_#00000040]"
                  >
                    <Link href="/donate">ร่วมทำบุญตอนนี้</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section className="w-full py-16 bg-[#eeece84c] flex flex-col items-center justify-center">
          <h2 className="font-bold text-[#38332e] text-3xl md:text-3xl text-center mb-2">
            "สุขไม่ได้เกิดจากสิ่งภายนอก แต่เกิดจากจิตใจที่สงบและปล่อยวาง"
          </h2>
          <p className="text-[#7c736a] text-base text-center mb-8">
            - พระพุทธวจนะ
          </p>
        </section>

        {/* Review Section */}
        <section className="w-full py-16 bg-white flex flex-col items-center">
          <h2 className="font-bold text-[#38332e] text-xl md:text-3xl text-center mt-8 mb-8">
            ความคิดเห็น
          </h2>
          <div className="flex flex-col md:flex-row gap-8 justify-center mb-8 w-full max-w-[1000px]">
            {group.map((review, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-[0px_4px_4px_#00000040] p-6 flex-1 min-w-[220px] transition-all duration-500"
              >
                <p className="text-[#7c736a] text-base text-center">{review}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-2 mb-8">
            {Array.from({ length: totalGroups }).map((_, idx) => (
              <span
                key={idx}
                className={`w-3 h-3 rounded-full ${
                  current === idx ? "bg-[#38332e]" : "bg-[#eeece8]"
                } transition-all duration-300`}
              />
            ))}
          </div>
          <div className="flex flex-col items-center w-full max-w-[500px] mt-8 mb-12">
            <form className="w-full flex gap-2" onSubmit={handleReviewSubmit}>
              <input
                type="text"
                placeholder="เขียนรีวิว"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="flex-1 border border-[#eeece8] rounded-lg px-4 py-3 text-[#38332e] bg-white shadow-[0px_2px_4px_#00000010]"
              />
              <button
                type="submit"
                className="bg-[#eeece8] text-[#38332e] h-11 w-11 rounded-lg flex items-center justify-center shadow-[0px_2px_4px_#00000010] hover:bg-[#e0a01e] hover:shadow-md transition-colors"
                aria-label="submit-review"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  className="transform -rotate-45"
                >
                  <path
                    fill="currentColor"
                    d="M2 21l21-9-21-9v7l15 2-15 2v7z"
                  />
                </svg>
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
