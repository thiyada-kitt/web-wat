"use client";

import React from "react";
import { Header, Footer } from "@/components/layout";
import { PageHero } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input as RadioInput } from "@/components/ui/input";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const donationTypes = [
  { id: "general", label: "บุญทั่วไป" },
  { id: "building", label: "สร้างอาคาร" },
  { id: "utilities", label: "ค่าน้ำค่าไฟ" },
  { id: "education", label: "การศึกษาธรรม" },
];

const bankInfo = [
  { label: "ชื่อบัญชี:", value: "วัดอยู่ดีบำรุงธรรม" },
  { label: "ธนาคาร:", value: "ธนาคารกรุงเทพ" },
  { label: "เลขที่บัญชี:", value: "XXX-X-XXXXX-X" },
  { label: "ประเภทบัญชี:", value: "ออมทรัพย์" },
];

export default function DonatePage() {
  // State สำหรับเบอร์โทรศัพท์
  const [phone, setPhone] = React.useState("");

  // ฟังก์ชันกรองเฉพาะตัวเลข
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const onlyNums = e.target.value.replace(/[^0-9]/g, "");
    setPhone(onlyNums);
  };

  // State สำหรับจำนวนเงิน
  const [amount, setAmount] = React.useState("");

  // ฟังก์ชันกรองเฉพาะตัวเลขและทศนิยม (อนุญาตจุดเดียว, ทศนิยมสูงสุด 2 ตำแหน่ง)
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // ลบตัวที่ไม่ใช่ตัวเลขหรือจุด
    let val = e.target.value.replace(/[^0-9.]/g, "");
    // ถ้ามีจุดมากกว่า 1 ให้รวมเฉพาะจุดแรก
    const parts = val.split(".");
    if (parts.length > 1) {
      // นำส่วนทศนิยมมารวม (ถ้ามีจุดซ้ำ)
      const integer = parts[0];
      const decimal = parts.slice(1).join("");
      val = integer + "." + decimal;
    }
    // จำกัดทศนิยมไม่เกิน 2 ตำแหน่ง
    if (val.includes(".")) {
      const [intPart, decPart] = val.split(".");
      val = intPart + "." + decPart.slice(0, 2);
    }
    setAmount(val);
  };

  // Slip upload: ref, state และ handler
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file =
      e.target.files && e.target.files.length > 0 ? e.target.files[0] : null;
    setSelectedFile(file);
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
  };

  React.useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // ย่อรูปฝั่ง client เพื่อให้ขนาดไม่ใหญ่เกินไปก่อนส่ง (maxWidth px, คุณภาพ 0-1)
  const resizeImage = (
    file: File,
    maxWidth = 1200,
    quality = 0.8
  ): Promise<string> => {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          let { width, height } = img;
          if (width > maxWidth) {
            const ratio = maxWidth / width;
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) return reject(new Error("Cannot get canvas context"));
          ctx.drawImage(img, 0, 0, width, height);
          // แปลงเป็น JPEG เพื่อลดขนาด (ยังคงรองรับ PNG ถ้าต้องการ เปลี่ยน mime)
          const dataUrl = canvas.toDataURL("image/jpeg", quality);
          URL.revokeObjectURL(url);
          resolve(dataUrl.split(",")[1] || "");
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });
  };

  // ฟอร์ม: state ของชื่อและประเภทการบริจาค
  const [name, setName] = React.useState("");
  const [donationTypeSelected, setDonationTypeSelected] =
    React.useState<string>("");

  // Toast alert state
  const [alertVisible, setAlertVisible] = React.useState(false);
  const [alertMessage, setAlertMessage] = React.useState("");
  const [alertType, setAlertType] = React.useState<"error" | "success">(
    "error"
  );

  const showAlert = (msg: string, isSuccess = false) => {
    setAlertMessage(msg);
    setAlertType(isSuccess ? "success" : "error");
    setAlertVisible(true);
    if (isSuccess) {
      // สั้น ๆ แล้วรีเฟรชหน้าให้เห็นการเปลี่ยนแปลง
      window.setTimeout(() => {
        setAlertVisible(false);
        window.location.reload();
      }, 1500);
    } else {
      window.setTimeout(() => setAlertVisible(false), 3500);
    }
  };

  // ตรวจสอบฟิลด์ที่มี * ก่อนส่งข้อมูล
  const handleSubmit = async (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.preventDefault();

    // เงื่อนไขการตรวจสอบ: ประเภทการบริจาค, จำนวนเงิน, แนบสลิป
    if (!donationTypeSelected) {
      showAlert("ไม่สามารถส่งข้อมูล: กรุณาเลือกประเภทการบริจาค", false);
      return;
    }

    if (!amount || Number(amount) <= 0) {
      showAlert("ไม่สามารถส่งข้อมูล: กรุณากรอกจำนวนเงินที่ถูกต้อง", false);
      return;
    }

    if (!selectedFile) {
      showAlert("ไม่สามารถส่งข้อมูล: กรุณาแนบสลิปการโอน", false);
      return;
    }

    try {
      // ย่อรูป (client-side) แล้วอ่านเป็น base64 (ไม่รวม prefix)
      const file = selectedFile as File;
      const base64 = await resizeImage(file, 1200, 0.8);

      const payload = {
        type: "donation",
        name,
        phone,
        email: undefined,
        donationType: donationTypeSelected,
        amount,
        timestamp: new Date().toISOString(),
        imageBase64: base64,
        imageName: selectedFile.name,
        imageType: "image/jpeg",
      };

      const res = await fetch("/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to save donation");

      showAlert("ส่งข้อมูลเรียบร้อยแล้ว", true);
    } catch (err) {
      console.error(err);
      showAlert("ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่", false);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <Header />

      {/* Toast alert (มุมขวาบน) */}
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

      <main className="relative w-full">
        <PageHero
          title="ร่วมบุญสร้างวัด"
          subtitle="ร่วมเป็นส่วนหนึ่งในการบำรุงรักษาและพัฒนาวัด"
        />

        <div className="relative w-full bg-[#eeece84c] py-[72px]">
          <div className="max-w-[908px] mx-auto px-4">
            <Card className="bg-white rounded-xl shadow-[0px_4px_4px_#00000040] mb-[72px]">
              <CardContent className="p-8">
                <h2 className="font-bold text-[#38332e] text-2xl font-['Inter'] mb-6">
                  แบบฟอร์มร่วมบุญ
                </h2>

                <p className="font-bold text-[#7c736a] text-sm font-['Inter'] mb-8">
                  ขอขอบพระคุณท่านที่มีจิตศรัทธาในการร่วมบุญกับวัดอยู่ดีบำรุงธรรม
                </p>

                <div className="mb-8">
                  <Label className="font-bold text-[#38332e] text-sm font-['Inter'] mb-4 block">
                    ประเภทการบริจาค *
                  </Label>

                  <div className="grid grid-cols-2 gap-6">
                    {donationTypes.map((type) => (
                      <div key={type.id} className="flex items-center gap-3">
                        <RadioInput
                          type="radio"
                          name="donationType"
                          id={type.id}
                          className="w-4 h-4 rounded-full border-[#f9b11f] checked:bg-[#f9b11f] checked:border-[#f9b11f]"
                          checked={donationTypeSelected === type.id}
                          onChange={() => setDonationTypeSelected(type.id)}
                        />
                        <Label
                          htmlFor={type.id}
                          className="font-bold text-[#38332e] text-sm font-['Inter'] cursor-pointer"
                        >
                          {type.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <Label className="font-bold text-[#38332e] text-sm font-['Inter']">
                      ชื่อ - นามสกุล
                    </Label>
                    <Input
                      placeholder="กรอกชื่อ - นามสกุล"
                      className="h-10 bg-[#e6e6e6] rounded-lg border-0 font-bold text-[#7c736a] text-sm font-['Inter'] placeholder:text-[#7c736a]"
                      value={name}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setName(e.target.value)
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="font-bold text-[#38332e] text-sm font-['Inter']">
                      เบอร์โทรศัพท์
                    </Label>
                    <Input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={10}
                      placeholder="กรอกเบอร์โทรศัพท์ 10 หลัก"
                      className="h-10 bg-[#e6e6e6] rounded-lg border-0 font-bold text-[#7c736a] text-sm font-['Inter'] placeholder:text-[#7c736a]"
                      value={phone}
                      onChange={handlePhoneChange}
                    />
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <Label className="font-bold text-[#38332e] text-sm font-['Inter']">
                    อีเมล
                  </Label>
                  <Input
                    placeholder="Example@gmail.com"
                    className="h-10 bg-[#e6e6e6] rounded-lg border-0 font-bold text-[#7c736a] text-sm font-['Inter'] placeholder:text-[#7c736a]"
                  />
                </div>

                <div className="space-y-2 mb-6">
                  <Label className="font-bold text-[#38332e] text-sm font-['Inter']">
                    จำนวนเงิน (บาท) *
                  </Label>
                  <Input
                    placeholder="0.00"
                    type="text"
                    inputMode="decimal"
                    pattern="[0-9]*([.][0-9]{0,2})?"
                    className="h-10 bg-[#e6e6e6] rounded-lg border-0 font-bold text-[#7c736a] text-sm font-['Inter'] placeholder:text-[#7c736a]"
                    value={amount}
                    onChange={handleAmountChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="font-bold text-[#38332e] text-sm font-['Inter']">
                    แนบสลิป *
                  </Label>
                  <div className="h-[184px] bg-[#e6e6e6] rounded-lg flex items-center justify-center p-4">
                    {/* hidden file input */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="hidden"
                      onChange={handleFileChange}
                    />

                    <div className="flex flex-col items-center gap-3">
                      {previewUrl ? (
                        <img
                          src={previewUrl}
                          alt="slip-preview"
                          className="max-h-[120px] object-contain rounded"
                        />
                      ) : (
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          className="w-56 h-11 bg-[#fbfaf9] rounded-lg shadow-[0px_4px_4px_#00000040] font-bold text-[#38332e] text-sm font-['Inter'] hover:bg-[#f5f4f3]"
                        >
                          อัปโหลดสลิป
                        </Button>
                      )}

                      {selectedFile ? (
                        <span className="text-sm text-[#7c736a]">
                          {selectedFile.name}
                        </span>
                      ) : (
                        <span className="text-sm text-[#7c736a]">
                          รองรับไฟล์รูปภาพ (JPG, PNG)
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleSubmit}
                  className="w-full mt-8 bg-[#f9b11f] hover:bg-[#e0a01e] text-white h-11 rounded-lg font-bold font-['Inter']"
                >
                  ส่งข้อมูล
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white rounded-xl shadow-[0px_4px_4px_#00000040]">
              <CardContent className="p-8">
                <h2 className="font-bold text-[#38332e] text-2xl font-['Inter'] mb-[61px]">
                  ข้อมูลบัญชีธนาคาร
                </h2>

                <div className="space-y-[38px]">
                  {bankInfo.map((info, index) => (
                    <div
                      key={index}
                      className="font-bold text-base font-['Inter']"
                    >
                      <span className="text-[#38332e]">{info.label}</span>
                      <span className="text-[#7c736a]"> {info.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
