import React, { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator, MonitorUp, Cable, Grid3X3, Smartphone, CheckCircle2, AlertTriangle } from "lucide-react";

export default function MCTRL4KLedCalculator() {
  const [widthM, setWidthM] = useState(5);
  const [heightM, setHeightM] = useState(3);

  const cabinetWidthM = 0.5;
  const cabinetHeightM = 1;
  const cabinetPixelW = 128;
  const cabinetPixelH = 256;
  const pixelsPerCabinet = cabinetPixelW * cabinetPixelH;

  const maxPixelsPerPortSafe = 600000;
  const maxPixelsPerPortOfficialApprox = 650000;
  const mctrl4kMaxPixels = 8800000;
  const mctrl4kPorts = 16;

  const result = useMemo(() => {
    const w = Number(widthM) || 0;
    const h = Number(heightM) || 0;

    const cabinetsAcross = Math.ceil(w / cabinetWidthM);
    const cabinetsHigh = Math.ceil(h / cabinetHeightM);
    const totalCabinets = cabinetsAcross * cabinetsHigh;

    const realWidth = cabinetsAcross * cabinetWidthM;
    const realHeight = cabinetsHigh * cabinetHeightM;

    const resolutionW = cabinetsAcross * cabinetPixelW;
    const resolutionH = cabinetsHigh * cabinetPixelH;
    const totalPixels = resolutionW * resolutionH;

    const safePorts = Math.max(0, Math.ceil(totalPixels / maxPixelsPerPortSafe));
    const officialPorts = Math.max(0, Math.ceil(totalPixels / maxPixelsPerPortOfficialApprox));
    const canUseMctrl4k = totalPixels <= mctrl4kMaxPixels && safePorts <= mctrl4kPorts;

    const cabinetsPerPortSafe = Math.floor(maxPixelsPerPortSafe / pixelsPerCabinet);
    const cabinetsPerPortOfficial = Math.floor(maxPixelsPerPortOfficialApprox / pixelsPerCabinet);

    return {
      cabinetsAcross,
      cabinetsHigh,
      totalCabinets,
      realWidth,
      realHeight,
      resolutionW,
      resolutionH,
      totalPixels,
      safePorts,
      officialPorts,
      canUseMctrl4k,
      cabinetsPerPortSafe,
      cabinetsPerPortOfficial,
    };
  }, [widthM, heightM]);

  const format = (num) => new Intl.NumberFormat("en-US").format(num);

  return (
    <div className="min-h-screen bg-slate-950 text-white" dir="rtl">
      <div className="mx-auto max-w-md md:max-w-6xl min-h-screen pb-24 md:pb-10">
        <div className="sticky top-0 z-20 bg-slate-950/95 backdrop-blur border-b border-white/10 px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-slate-400">NovaStar MCTRL4K</p>
              <h1 className="text-xl md:text-3xl font-bold">LED Calculator</h1>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <Smartphone className="w-6 h-6" />
            </div>
          </div>
        </div>

        <main className="p-4 md:p-8 space-y-5">
          <Card className="bg-gradient-to-br from-white/15 to-white/5 border-white/10 text-white rounded-3xl shadow-2xl">
            <CardContent className="p-5 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">
                <Calculator className="w-4 h-4" />
                كابينة 50×100 سم · 128×256 Pixel
              </div>
              <h2 className="text-2xl md:text-4xl font-bold leading-tight">
                احسب الشاشة من المتر للكباين والبورتات
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-7">
                أدخل عرض وارتفاع الشاشة، والتطبيق يحسب عدد الكباين، الريزوليوشن، وعدد بورتات MCTRL4K الآمنة.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/10 text-white rounded-3xl">
            <CardContent className="p-5 grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-slate-200">عرض الشاشة بالمتر</Label>
                <Input
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  min="0"
                  value={widthM}
                  onChange={(e) => setWidthM(e.target.value)}
                  className="bg-slate-900 border-white/10 text-white text-2xl h-14 rounded-2xl"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-200">ارتفاع الشاشة بالمتر</Label>
                <Input
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  min="0"
                  value={heightM}
                  onChange={(e) => setHeightM(e.target.value)}
                  className="bg-slate-900 border-white/10 text-white text-2xl h-14 rounded-2xl"
                />
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <ResultCard
              icon={<Grid3X3 className="w-5 h-5" />}
              title="عدد الكباين"
              value={`${result.totalCabinets}`}
              note={`${result.cabinetsAcross} عرض × ${result.cabinetsHigh} ارتفاع`}
            />
            <ResultCard
              icon={<MonitorUp className="w-5 h-5" />}
              title="الريزوليوشن"
              value={`${format(result.resolutionW)} × ${format(result.resolutionH)}`}
              note={`${format(result.totalPixels)} Pixel`}
            />
            <ResultCard
              icon={<Cable className="w-5 h-5" />}
              title="البورتات"
              value={`${result.safePorts}`}
              note="Safe Ports"
            />
            <ResultCard
              icon={result.canUseMctrl4k ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
              title="MCTRL4K"
              value={result.canUseMctrl4k ? "مناسب" : "غير مناسب"}
              note="8.8M / 16 Ports"
              good={result.canUseMctrl4k}
            />
          </div>

          <Card className="bg-white/10 border-white/10 text-white rounded-3xl">
            <CardContent className="p-5 space-y-4">
              <h2 className="text-xl font-bold">تفاصيل الحساب</h2>
              <div className="grid gap-3 md:grid-cols-2">
                <Info label="المقاس الفعلي بعد التقريب" value={`${result.realWidth}m عرض × ${result.realHeight}m ارتفاع`} />
                <Info label="عدد البيكسلات في الكابينة" value={`${format(pixelsPerCabinet)} Pixel`} />
                <Info label="الكباين الآمنة لكل Port" value={`${result.cabinetsPerPortSafe} كابينة تقريبًا`} />
                <Info label="الكباين الرسمية التقريبية لكل Port" value={`${result.cabinetsPerPortOfficial} كابينة تقريبًا`} />
              </div>

              <div className="rounded-3xl bg-slate-900/80 p-4 border border-white/10">
                <p className="text-base font-semibold mb-2">توصية التوزيع</p>
                <p className="text-slate-300 leading-8 text-sm md:text-base">
                  استخدم <span className="text-white font-bold">{result.safePorts} بورت</span> على الأقل،
                  ولا تزود الحمل على البورت الواحد عن 600 ألف بيكسل تقريبًا. للشغل اللي فيه تصوير أو حفلات، سيب هامش أمان.
                </p>
              </div>
            </CardContent>
          </Card>
        </main>

        <div className="fixed bottom-0 left-0 right-0 md:hidden bg-slate-950/95 backdrop-blur border-t border-white/10 p-3">
          <div className="max-w-md mx-auto grid grid-cols-3 gap-2 text-center">
            <MiniStat label="Cabinets" value={result.totalCabinets} />
            <MiniStat label="Ports" value={result.safePorts} />
            <MiniStat label="Pixels" value={`${(result.totalPixels / 1000000).toFixed(2)}M`} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultCard({ icon, title, value, note, good }) {
  return (
    <Card className="bg-white/10 border-white/10 text-white rounded-3xl shadow-xl">
      <CardContent className="p-4 space-y-2">
        <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
          {icon}
        </div>
        <p className="text-slate-300 text-xs md:text-sm">{title}</p>
        <p className={`text-xl md:text-2xl font-bold ${good === false ? "text-red-300" : "text-white"}`}>{value}</p>
        <p className="text-slate-400 text-xs md:text-sm leading-5">{note}</p>
      </CardContent>
    </Card>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-900/70 p-4 border border-white/10">
      <p className="text-slate-400 text-xs mb-1">{label}</p>
      <p className="font-bold text-white text-sm md:text-base">{value}</p>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-2xl bg-white/10 py-2 px-3">
      <p className="text-[10px] text-slate-400">{label}</p>
      <p className="text-sm font-bold text-white">{value}</p>
    </div>
  );
}
