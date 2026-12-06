import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, FileSearch, Landmark, Presentation, ScrollText } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import constructionImage from "@/assets/hero-construction.jpg";

export const Route = createFileRoute("/association-audit")({
  head: () => ({
    meta: [
      { title: "조합감사 — 재건축·재개발 조합 운영·자금집행 검토 | 바른집행" },
      {
        name: "description",
        content:
          "재건축·재개발 조합의 회계, 지출, 계약, 세무 및 의사결정 절차를 독립적으로 검토하는 조합감사 서비스. 월 단위 점검과 보고 체계를 안내합니다.",
      },
      { property: "og:title", content: "조합감사 — 재건축·재개발 조합 운영 감독 | 바른집행" },
      {
        property: "og:description",
        content:
          "사업 추진 단계의 조합 회계·지출·계약·자금집행을 규정과 증빙에 따라 점검하고 조합원에게 설명 가능한 결과로 보고합니다.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AssociationAuditPage,
});

const areas = [
  {
    icon: FileSearch,
    number: "01",
    title: "회계·지출 검토",
    description: "회계 처리의 형식뿐 아니라 실제 지출의 근거, 승인 절차, 증빙과 지급 내역을 함께 대조합니다.",
    items: ["월별 지출결의서·증빙·계좌 거래내역 대조", "예산과 의결 사항 대비 실제 집행 여부 확인", "중복 지급·증빙 누락·미정산 항목 점검", "운영비·업무추진비·예비비 사용 근거 확인"],
  },
  {
    icon: ScrollText,
    number: "02",
    title: "계약·협력업체 지출 검토",
    description: "용역·공사 계약의 체결 경위와 의결 조건, 대금 지급 단계를 연결해 검토합니다.",
    items: ["계약서·견적서·업체 선정 관련 자료 확인", "총회·이사회 의결과 계약 조건의 일치 여부 검토", "계약금·중도금·잔금의 지급 조건 및 증빙 대조", "설계 변경·추가 계약·추가 지출의 승인 근거 확인"],
  },
  {
    icon: Landmark,
    number: "03",
    title: "자금집행·세무 리스크 점검",
    description: "중요한 자금집행 전에 확인할 사항을 정리하고 세무 신고와 분담금 관련 자료의 일관성을 살펴봅니다.",
    items: ["주요 자금집행 결정의 근거와 절차 검토", "부가세·원천세 등 신고 자료와 장부 대조", "분담금·환급금 산정 근거와 변동 요인 확인", "확인이 필요한 세무 쟁점의 전문가 협의 사항 정리"],
  },
  {
    icon: Presentation,
    number: "04",
    title: "운영 절차·조합원 보고",
    description: "의사결정과 집행 기록이 남도록 하고, 검토 결과를 조합 집행부와 조합원이 이해할 수 있게 구분해 보고합니다.",
    items: ["총회·이사회 의결과 집행 내역 대조", "자료 요청·소명·추가 확인 과정의 기록", "확인 사실·미확인 사항·개선 권고의 구분", "정기 보고서와 합의된 범위의 조합원 설명"],
  },
];

const stages = [
  { title: "조합 설립·초기 운영", description: "운영비와 초기 용역 계약의 집행 기준, 자료 보관 및 승인 절차를 정비합니다." },
  { title: "시공자·협력업체 선정", description: "선정 관련 의결과 계약 조건, 계약 변경과 자금집행 근거를 함께 확인합니다." },
  { title: "관리처분·공사 진행", description: "공사비·용역비 지급, 추가 지출, 분담금 변동 관련 자료를 단계별로 점검합니다." },
  { title: "준공·정산·청산", description: "정산 자료와 미해결 지출을 대조하고 잔여 자산·부채 및 청산 근거를 확인합니다." },
];

function AssociationAuditPage() {
  return (
    <PageShell>
      <section className="relative isolate overflow-hidden">
        <img
          src={constructionImage}
          alt="재건축·재개발 사업 현장의 건축물과 크레인"
          width={1920}
          height={1080}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-hero" />
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="text-sm text-gold">바른집행 · 재건축·재개발 조합 운영 감독</p>
          <h1 className="mt-5 font-serif text-5xl leading-tight tracking-normal text-primary-foreground md:text-6xl">조합감사</h1>
          <p className="mt-6 max-w-2xl text-2xl leading-relaxed text-primary-foreground">
            사업을 만드는 조합의 돈과 결정,<br />규정과 증빙으로 검토합니다.
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/80">
            조합 설립부터 정산·청산까지 이어지는 회계·지출·계약·자금집행을 독립적으로 점검하는 별도 서비스입니다.
            특정 개인이 아닌 조합 운영 전반의 근거와 절차를 확인합니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 bg-gold text-gold-foreground hover:bg-gold/90">
              <Link to="/contact">조합감사 상담 신청 <ArrowRight /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <Link to="/contract">조합감사 계약 안내</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-parchment">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 md:grid-cols-3">
          {[
            ["조합 집행부·대의원", "주요 지출과 의사결정의 근거를 외부 시각으로 점검하고 싶은 경우"],
            ["조합원", "사업비와 분담금에 영향을 주는 지출을 설명 가능한 자료로 확인하고 싶은 경우"],
            ["정비사업 추진 주체", "사업 단계에 맞는 정기 검토와 기록·보고 체계를 마련하고 싶은 경우"],
          ].map(([title, description]) => (
            <div key={title}>
              <h2 className="text-lg tracking-normal">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <p className="text-sm text-gold">조합감사 업무</p>
        <h2 className="mt-3 text-3xl leading-tight tracking-normal md:text-4xl">기록이 맞는지를 넘어, 집행이 타당한지까지.</h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
          회계장부가 정리되어 있어도 지출의 목적이나 승인 절차가 적절하지 않을 수 있습니다. 실제 거래와 증빙, 의결과 계약을 연결해 확인하며 최종 범위는 조합의 사업 단계와 자료 현황에 따라 계약으로 확정합니다.
        </p>
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {areas.map((area) => (
            <article key={area.number} className="border-t border-border pt-7">
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl text-gold">{area.number}</span>
                <area.icon className="h-6 w-6 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-2xl tracking-normal">{area.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{area.description}</p>
              <ul className="mt-6 space-y-3">
                {area.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-parchment py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm text-gold">사업 단계별 점검</p>
          <h2 className="mt-3 text-3xl tracking-normal">조합의 진행 단계에 따라 확인할 자료도 달라집니다.</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {stages.map((stage, index) => (
              <li key={stage.title} className="border-t border-border pt-5">
                <span className="text-sm text-gold">0{index + 1}</span>
                <h3 className="mt-3 text-xl tracking-normal">{stage.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{stage.description}</p>
              </li>
            ))}
          </ol>
          <Button asChild variant="link" className="mt-8 h-auto px-0 text-gold hover:text-gold/80">
            <Link to="/process">조합감사 월간 진행 절차 보기 <ArrowRight /></Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="text-sm text-gold">정기 검토와 보고</p>
          <h2 className="mt-3 text-3xl tracking-normal">문제가 생긴 뒤가 아니라,<br />집행 전후의 기록으로 확인합니다.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            월별 자료 수집과 대조를 기본으로 하고, 주요 계약·거액 지출·추가 분담금 등 중요한 사안은 별도 검토 일정을 협의합니다. 보고서에는 확인한 사실과 근거, 소명이 필요한 항목, 자료 부족으로 확인하지 못한 사항을 나누어 기록합니다.
          </p>
        </div>
        <div className="border-l-2 border-gold pl-6">
          <h3 className="text-xl tracking-normal">업무 범위와 한계</h3>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <li>조합의 정관·규약·의결·계약 및 제공된 자료를 바탕으로 하는 독립 검토이며, 법정 회계감사나 수사기관의 조사를 대체하지 않습니다.</li>
            <li>자료 열람과 관계자 소명은 적법한 권한과 조합의 협조를 전제로 하며, 자료가 부족한 사항은 확인의 한계로 명시합니다.</li>
            <li>법률 판단, 공사 원가 감정, 기술적 안전진단은 별도 전문가의 영역입니다. 필요한 경우 해당 전문가의 검토가 필요함을 보고합니다.</li>
            <li>아파트 입주 후 관리비·장기수선충당금을 점검하는 아파트 외부감사와는 대상·자료·보수·보고 절차를 별도로 정합니다.</li>
          </ul>
        </div>
      </section>

      <section className="bg-ink py-14 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl tracking-normal md:text-3xl">조합의 사업 단계에 맞는 검토 범위를 정하세요.</h2>
            <p className="mt-3 text-sm text-primary-foreground/75">조합명, 사업 단계, 세대 수와 우선 확인이 필요한 지출·계약을 알려주세요.</p>
          </div>
          <Button asChild size="lg" className="h-12 bg-gold text-gold-foreground hover:bg-gold/90">
            <Link to="/contact">조합감사 상담 신청 <ArrowRight /></Link>
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
