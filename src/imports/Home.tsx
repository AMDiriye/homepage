import svgPaths from "./svg-abjwtjahsa";
import imgImage4 from "figma:asset/f21ac4ab877bbe26bd52f2ce93eff9a023c73554.png";

function Battery() {
  return (
    <div className="absolute contents right-[14.34px] top-[17.33px]" data-name="Battery">
      <div className="absolute h-[11.333px] opacity-[0.35] right-[16.67px] rounded-[2.667px] top-[17.33px] w-[22px]" data-name="Border">
        <div aria-hidden="true" className="absolute border border-[#d0d5dd] border-solid inset-0 pointer-events-none rounded-[2.667px]" />
      </div>
      <div className="absolute h-[4px] right-[14.34px] top-[21px] w-[1.328px]" data-name="Cap">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
          <path d={svgPaths.p32d253c0} fill="var(--fill-0, #D0D5DD)" id="Cap" opacity="0.4" />
        </svg>
      </div>
      <div className="absolute bg-[#101828] h-[7.333px] right-[18.67px] rounded-[1.333px] top-[19.33px] w-[18px]" data-name="Capacity" />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents right-[14.34px] top-[17.33px]" data-name="Group">
      <Battery />
      <div className="absolute h-[11px] right-[43.67px] top-[17.33px] w-[15.333px]" data-name="Wifi">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 11">
          <path d={svgPaths.p39712400} fill="var(--fill-0, #101828)" id="Wifi" />
        </svg>
      </div>
      <div className="absolute h-[10.667px] right-[64px] top-[17.67px] w-[17px]" data-name="Cellular Connection">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 11">
          <path d={svgPaths.p26d17600} fill="var(--fill-0, #101828)" id="Cellular Connection" />
        </svg>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="h-[44px] relative shrink-0 w-full" data-name="System Time Bar">
        <Group />
        <div className="absolute bottom-1/4 left-[21px] top-[27.27%] w-[54px]" data-name="Time">
          <p className="absolute font-['SF_Pro_Display:Semibold',sans-serif] leading-[16px] left-0 not-italic right-0 text-[#101828] text-[14px] text-center top-[calc(50%-7.5px)] tracking-[-0.28px]">9:41</p>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]">
      <Frame2 />
    </div>
  );
}

function Battery1() {
  return (
    <div className="absolute contents right-[14.34px] top-[17.33px]" data-name="Battery">
      <div className="absolute h-[11.333px] opacity-[0.35] right-[16.67px] rounded-[2.667px] top-[17.33px] w-[22px]" data-name="Border">
        <div aria-hidden="true" className="absolute border border-[#d0d5dd] border-solid inset-0 pointer-events-none rounded-[2.667px]" />
      </div>
      <div className="absolute h-[4px] right-[14.34px] top-[21px] w-[1.328px]" data-name="Cap">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
          <path d={svgPaths.p32d253c0} fill="var(--fill-0, #D0D5DD)" id="Cap" opacity="0.4" />
        </svg>
      </div>
      <div className="absolute bg-[#101828] h-[7.333px] right-[18.67px] rounded-[1.333px] top-[19.33px] w-[18px]" data-name="Capacity" />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents right-[14.34px] top-[17.33px]" data-name="Group">
      <Battery1 />
      <div className="absolute h-[11px] right-[43.67px] top-[17.33px] w-[15.333px]" data-name="Wifi">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 11">
          <path d={svgPaths.p39712400} fill="var(--fill-0, #101828)" id="Wifi" />
        </svg>
      </div>
      <div className="absolute h-[10.667px] right-[64px] top-[17.67px] w-[17px]" data-name="Cellular Connection">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 11">
          <path d={svgPaths.p26d17600} fill="var(--fill-0, #101828)" id="Cellular Connection" />
        </svg>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="user-03">
        <div className="absolute inset-[12.5%_12.5%_16.67%_12.5%]" data-name="Icon">
          <div className="absolute inset-[-5.88%_-5.56%]" style={{ "--stroke-0": "rgba(16, 24, 40, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 19">
              <path d={svgPaths.pb43fd00} id="Icon" stroke="var(--stroke-0, #101828)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="message-question-circle">
        <div className="absolute inset-[12.5%_12.5%_16.67%_9.96%]" data-name="Icon">
          <div className="absolute inset-[-5.88%_-5.37%]" style={{ "--stroke-0": "rgba(16, 24, 40, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 19">
              <path d={svgPaths.p22f3cf00} id="Icon" stroke="var(--stroke-0, #101828)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextPadding() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0" data-name="Text padding">
      <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#101828] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        <span>{`Get `}</span>
        <span style={{ fontVariationSettings: "'wdth' 100" }}>£</span>100
      </p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]">
      <div className="h-[44px] relative shrink-0 w-full" data-name="System Time Bar">
        <Group1 />
        <div className="absolute bottom-1/4 left-[21px] top-[27.27%] w-[54px]" data-name="Time">
          <p className="absolute font-['SF_Pro_Display:Semibold',sans-serif] leading-[16px] left-0 not-italic right-0 text-[#101828] text-[14px] text-center top-[calc(50%-7.5px)] tracking-[-0.28px]">9:41</p>
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="Home Header">
        <div className="flex flex-row items-center size-full">
          <div className="box-border content-stretch flex items-center justify-between p-[16px] relative w-full">
            <Frame8 />
            <div className="h-[24px] relative shrink-0 w-[97.093px]" data-name="Odola">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 98 24">
                <g id="Odola">
                  <path d={svgPaths.p1df1980} fill="var(--fill-0, #21D163)" id="Vector" />
                  <path d={svgPaths.p3d47b740} fill="var(--fill-0, #21D163)" id="Vector_2" />
                  <path d={svgPaths.p24533000} fill="var(--fill-0, #21D163)" id="Vector_3" />
                  <path d={svgPaths.pc317e00} fill="var(--fill-0, #21D163)" id="Vector_4" />
                  <path d={svgPaths.p35b92000} fill="var(--fill-0, #21D163)" id="Vector_5" />
                </g>
              </svg>
            </div>
            <div className="bg-white opacity-0 relative rounded-[9999px] shrink-0" data-name="Buttons/Button">
              <div className="box-border content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[12px] py-[8px] relative rounded-[inherit]">
                <TextPadding />
              </div>
              <div aria-hidden="true" className="absolute border border-[#101828] border-solid inset-0 pointer-events-none rounded-[9999px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bg-[#f2f4f7] box-border content-stretch flex gap-[8px] items-center left-[16px] p-[12px] rounded-[12px] top-[212px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="plus">
        <div className="absolute inset-[20.833%]" data-name="Icon">
          <div className="absolute inset-[-7.143%]" style={{ "--stroke-0": "rgba(16, 24, 40, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path d="M8 1V15M1 8H15" id="Icon" stroke="var(--stroke-0, #101828)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#101828] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Add Money
      </p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute bg-[#f2f4f7] box-border content-stretch flex gap-[8px] items-center left-[159px] p-[12px] rounded-[12px] top-[212px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="arrow-narrow-up-right">
        <div className="absolute inset-1/4" data-name="Icon">
          <div className="absolute inset-[-8.333%]" style={{ "--stroke-0": "rgba(16, 24, 40, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
              <path d="M1 13L13 1M13 1H5M13 1V9" id="Icon" stroke="var(--stroke-0, #101828)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#101828] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Payments
      </p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[16px] top-[128px]">
      <p className="absolute font-['Roboto:Medium',sans-serif] font-medium leading-[normal] left-[16px] text-[#101828] text-[16px] text-nowrap top-[128px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Odola Account
      </p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute bg-[#f2f4f7] box-border content-stretch flex gap-[8px] items-center left-[294px] p-[12px] rounded-[12px] top-[212px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="bank">
        <div className="absolute inset-[12.6%_12.5%_12.5%_12.5%]" data-name="Icon">
          <div className="absolute inset-[-5.56%]" style={{ "--stroke-0": "rgba(16, 24, 40, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
              <path d={svgPaths.p21a94400} id="Icon" stroke="var(--stroke-0, #101828)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#101828] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Details
      </p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[16px] top-[128px]">
      <p className="absolute font-['Roboto:Bold',sans-serif] font-bold leading-[normal] left-[16px] text-[#101828] text-[28px] text-nowrap top-[159px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        £122,491.04
      </p>
      <Frame1 />
      <Frame13 />
      <Group3 />
      <Frame14 />
    </div>
  );
}

function Group2() {
  return (
    <div className="font-['Roboto:SemiBold',sans-serif] font-semibold grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[normal] place-items-start relative shrink-0 text-[14px]">
      <p className="[grid-area:1_/_1] ml-0 mt-0 relative text-[#475467] w-[49.408px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Activity
      </p>
      <p className="[grid-area:1_/_1] ml-[350.563px] mt-0 relative text-[#1db556] text-nowrap text-right translate-x-[-100%] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        View All
      </p>
    </div>
  );
}

function NavigationBar() {
  return (
    <div className="relative shrink-0 w-full" data-name="Navigation Bar">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[12px] items-center pb-[4px] pt-[16px] px-[12px] relative w-full">
          <Group2 />
        </div>
      </div>
    </div>
  );
}

function TextAndSupportingText() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start leading-[24px] min-h-px min-w-px relative shrink-0 text-nowrap whitespace-pre" data-name="Text and supporting text">
      <p className="font-['Roboto:Medium',sans-serif] font-medium relative shrink-0 text-[#101828] text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Tian Tian Market
      </p>
      <p className="font-['Roboto:Regular',sans-serif] font-normal relative shrink-0 text-[#667085] text-[14px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`12:00 • Card `}</p>
    </div>
  );
}

function AvatarLabelGroup() {
  return (
    <div className="basis-0 content-stretch flex gap-[12px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Avatar label group">
      <div className="bg-[#f2f4f7] overflow-clip relative rounded-[9999px] shrink-0 size-[32px]" data-name="Featured icon">
        <div className="absolute left-[8px] overflow-clip size-[16px] top-[8px]" data-name="arrow-narrow-up-right">
          <div className="absolute inset-1/4" data-name="Icon">
            <div className="absolute inset-[-8.33%]" style={{ "--stroke-0": "rgba(102, 112, 133, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                <path d={svgPaths.p18b29500} id="Icon" stroke="var(--stroke-0, #667085)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <TextAndSupportingText />
    </div>
  );
}

function TextAndSupportingText1() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-nowrap text-right whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        -£43.69
      </p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between p-[12px] relative w-full">
          <AvatarLabelGroup />
          <div className="content-stretch flex gap-[12px] items-center justify-end relative shrink-0" data-name="Avatar label group">
            <TextAndSupportingText1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame3 />
    </div>
  );
}

function TextAndSupportingText2() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start leading-[24px] min-h-px min-w-px relative shrink-0 text-nowrap whitespace-pre" data-name="Text and supporting text">
      <p className="font-['Roboto:Medium',sans-serif] font-medium relative shrink-0 text-[#101828] text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Global Send Refund
      </p>
      <p className="font-['Roboto:Regular',sans-serif] font-normal relative shrink-0 text-[#667085] text-[14px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`9:41 • Global Send `}</p>
    </div>
  );
}

function AvatarLabelGroup1() {
  return (
    <div className="basis-0 content-stretch flex gap-[12px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Avatar label group">
      <div className="bg-[#f2f4f7] overflow-clip relative rounded-[9999px] shrink-0 size-[32px]" data-name="Featured icon">
        <div className="absolute left-[8px] overflow-clip size-[16px] top-[8px]" data-name="plus">
          <div className="absolute inset-[20.833%]" data-name="Icon">
            <div className="absolute inset-[-7.14%]" style={{ "--stroke-0": "rgba(102, 112, 133, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
                <path d={svgPaths.p386a9f40} id="Icon" stroke="var(--stroke-0, #667085)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <TextAndSupportingText2 />
    </div>
  );
}

function TextAndSupportingText3() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-nowrap text-right whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        +£102.99
      </p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between p-[12px] relative w-full">
          <AvatarLabelGroup1 />
          <div className="content-stretch flex gap-[12px] items-center justify-end relative shrink-0" data-name="Avatar label group">
            <TextAndSupportingText3 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame6 />
    </div>
  );
}

function TextAndSupportingText4() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start leading-[24px] min-h-px min-w-px relative shrink-0 text-nowrap whitespace-pre" data-name="Text and supporting text">
      <p className="font-['Roboto:Medium',sans-serif] font-medium relative shrink-0 text-[#101828] text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Barts Health NHS Trust
      </p>
      <p className="font-['Roboto:Regular',sans-serif] font-normal relative shrink-0 text-[#667085] text-[14px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        9:41 • Bank Transfer
      </p>
    </div>
  );
}

function AvatarLabelGroup2() {
  return (
    <div className="basis-0 content-stretch flex gap-[12px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Avatar label group">
      <div className="bg-[#f2f4f7] overflow-clip relative rounded-[9999px] shrink-0 size-[32px]" data-name="Featured icon">
        <div className="absolute left-[8px] overflow-clip size-[16px] top-[8px]" data-name="plus">
          <div className="absolute inset-[20.833%]" data-name="Icon">
            <div className="absolute inset-[-7.14%]" style={{ "--stroke-0": "rgba(102, 112, 133, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
                <path d={svgPaths.p386a9f40} id="Icon" stroke="var(--stroke-0, #667085)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <TextAndSupportingText4 />
    </div>
  );
}

function TextAndSupportingText5() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-nowrap text-right whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        +£2923.86
      </p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between p-[12px] relative w-full">
          <AvatarLabelGroup2 />
          <div className="content-stretch flex gap-[12px] items-center justify-end relative shrink-0" data-name="Avatar label group">
            <TextAndSupportingText5 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame7 />
    </div>
  );
}

function TextAndSupportingText6() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start leading-[24px] min-h-px min-w-px relative shrink-0 text-nowrap whitespace-pre" data-name="Text and supporting text">
      <p className="font-['Roboto:Medium',sans-serif] font-medium relative shrink-0 text-[#101828] text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Global Send Payment
      </p>
      <p className="font-['Roboto:Regular',sans-serif] font-normal relative shrink-0 text-[#667085] text-[14px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`9:41 • Global Send `}</p>
    </div>
  );
}

function AvatarLabelGroup3() {
  return (
    <div className="basis-0 content-stretch flex gap-[12px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Avatar label group">
      <div className="bg-[#f2f4f7] overflow-clip relative rounded-[9999px] shrink-0 size-[32px]" data-name="Featured icon">
        <div className="absolute left-[8px] overflow-clip size-[16px] top-[8px]" data-name="arrow-narrow-up-right">
          <div className="absolute inset-1/4" data-name="Icon">
            <div className="absolute inset-[-8.33%]" style={{ "--stroke-0": "rgba(102, 112, 133, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                <path d={svgPaths.p18b29500} id="Icon" stroke="var(--stroke-0, #667085)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <TextAndSupportingText6 />
    </div>
  );
}

function TextAndSupportingText7() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-nowrap text-right whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        -£102.99
      </p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between p-[12px] relative w-full">
          <AvatarLabelGroup3 />
          <div className="content-stretch flex gap-[12px] items-center justify-end relative shrink-0" data-name="Avatar label group">
            <TextAndSupportingText7 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame16 />
    </div>
  );
}

function TextAndSupportingText8() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start leading-[24px] min-h-px min-w-px relative shrink-0 text-nowrap whitespace-pre" data-name="Text and supporting text">
      <p className="font-['Roboto:Medium',sans-serif] font-medium relative shrink-0 text-[#101828] text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Nike
      </p>
      <p className="font-['Roboto:Regular',sans-serif] font-normal relative shrink-0 text-[#667085] text-[14px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`12:00 • Card `}</p>
    </div>
  );
}

function AvatarLabelGroup4() {
  return (
    <div className="basis-0 content-stretch flex gap-[12px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Avatar label group">
      <div className="bg-[#f2f4f7] overflow-clip relative rounded-[9999px] shrink-0 size-[32px]" data-name="Featured icon">
        <div className="absolute left-[8px] overflow-clip size-[16px] top-[8px]" data-name="arrow-narrow-up-right">
          <div className="absolute inset-1/4" data-name="Icon">
            <div className="absolute inset-[-8.33%]" style={{ "--stroke-0": "rgba(102, 112, 133, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                <path d={svgPaths.p18b29500} id="Icon" stroke="var(--stroke-0, #667085)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <TextAndSupportingText8 />
    </div>
  );
}

function TextAndSupportingText9() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-nowrap text-right whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        -£89.99
      </p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between p-[12px] relative w-full">
          <AvatarLabelGroup4 />
          <div className="content-stretch flex gap-[12px] items-center justify-end relative shrink-0" data-name="Avatar label group">
            <TextAndSupportingText9 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame17 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="relative shrink-0 w-full" data-name="Navigation Bar">
        <div className="flex flex-row items-center size-full">
          <div className="box-border content-stretch flex gap-[16px] items-center pb-[4px] pt-[16px] px-[12px] relative w-full">
            <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#667085] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
              Saturday • 31 Jul 2025
            </p>
          </div>
        </div>
      </div>
      <Frame11 />
      <Frame15 />
      <div className="relative shrink-0 w-full" data-name="Navigation Bar">
        <div className="flex flex-row items-center size-full">
          <div className="box-border content-stretch flex gap-[16px] items-center pb-[4px] pt-[16px] px-[12px] relative w-full">
            <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#667085] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
              Thursday • 28 Jul 2025
            </p>
          </div>
        </div>
      </div>
      <Frame10 />
      <div className="relative shrink-0 w-full" data-name="Navigation Bar">
        <div className="flex flex-row items-center size-full">
          <div className="box-border content-stretch flex gap-[16px] items-center pb-[4px] pt-[16px] px-[12px] relative w-full">
            <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#667085] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
              Wednesday • 27 Jul 2025
            </p>
          </div>
        </div>
      </div>
      <Frame9 />
      <Frame12 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-[370px] w-[375px]">
      <div aria-hidden="true" className="absolute border-[#f2f4f7] border-[1px_0px_0px] border-solid inset-0 pointer-events-none" />
      <NavigationBar />
      <Frame19 />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bg-white bottom-[39.22%] box-border content-stretch flex items-center justify-between left-0 px-[20px] py-[8px] right-0 top-0">
      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[72px]" data-name="Tab">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="home-01">
          <div className="absolute inset-[9.45%_12.5%_12.5%_12.5%]" data-name="Icon">
            <div className="absolute inset-[-5.34%_-5.56%]" style={{ "--stroke-0": "rgba(29, 181, 86, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 21">
                <path d={svgPaths.p3516cdf0} id="Icon" stroke="var(--stroke-0, #1DB556)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
        <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[18px] min-w-full relative shrink-0 text-[#1db556] text-[12px] text-center w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Home
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[72px]" data-name="Tab">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="arrow-narrow-up-right">
          <div className="absolute inset-1/4" data-name="Icon">
            <div className="absolute inset-[-8.333%]" style={{ "--stroke-0": "rgba(16, 24, 40, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                <path d="M1 13L13 1M13 1H5M13 1V9" id="Icon" stroke="var(--stroke-0, #101828)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
        <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[18px] min-w-full relative shrink-0 text-[#344054] text-[12px] text-center w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Global Send
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[72px]" data-name="Tab">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="credit-card-02">
          <div className="absolute inset-[20.83%_8.33%]" data-name="Icon">
            <div className="absolute inset-[-7.14%_-5%]" style={{ "--stroke-0": "rgba(16, 24, 40, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 16">
                <path d={svgPaths.p440f700} id="Icon" stroke="var(--stroke-0, #101828)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
        <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[18px] min-w-full relative shrink-0 text-[#101828] text-[12px] text-center w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Card
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[72px]" data-name="Tab">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="user-03">
          <div className="absolute inset-[12.5%_12.5%_16.67%_12.5%]" data-name="Icon">
            <div className="absolute inset-[-5.88%_-5.56%]" style={{ "--stroke-0": "rgba(16, 24, 40, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 19">
                <path d={svgPaths.pb43fd00} id="Icon" stroke="var(--stroke-0, #101828)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
        <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[18px] min-w-full relative shrink-0 text-[#344054] text-[12px] text-center w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Profile
        </p>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[44px]">
      <div className="bg-white box-border content-stretch flex gap-[6px] items-center justify-center overflow-clip px-[16px] py-[10px] relative rounded-[9999px] shrink-0 size-[44px]" data-name="Buttons/Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="arrow-right">
          <div className="absolute inset-[20.833%]" data-name="Icon">
            <div className="absolute inset-[-7.143%]" style={{ "--stroke-0": "rgba(52, 64, 84, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                <path d={svgPaths.p19aed710} id="Icon" stroke="var(--stroke-0, #344054)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AvatarLabelGroup5() {
  return (
    <div className="basis-0 content-stretch flex gap-[11px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Avatar label group">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[55px]" data-name="image 4">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage4} />
          </div>
        </div>
      </div>
      <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#101828] text-[16px] w-[196px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <span>{`Send Home: `}</span>
        <span className="font-['Roboto:Regular',sans-serif] font-normal" style={{ fontVariationSettings: "'wdth' 100" }}>
          Quick, easy, stress-free, no hidden fees.
        </span>
      </p>
      <Frame21 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="h-[73px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex h-[73px] items-center justify-between p-[12px] relative w-full">
          <AvatarLabelGroup5 />
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[3px] top-[2px] w-[344px]">
      <Frame18 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="absolute h-[68px] left-[16px] top-[281px] w-[341px]">
      <div className="absolute bg-white h-[76px] left-0 rounded-[16px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.17)] top-0 w-[347px]" />
      <Frame4 />
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-white relative size-full" data-name="Home">
      <Frame5 />
      <Frame23 />
      <Group4 />
      <Frame20 />
      <div className="absolute bottom-0 h-[102px] left-0 w-[375px]" data-name="System Nav">
        <Frame />
        <div className="absolute bg-white bottom-0 left-0 right-0 top-[60.78%]" data-name="System Bar">
          <div className="absolute bg-[#101828] bottom-[12px] h-[5px] left-1/2 rounded-[24px] translate-x-[-50%] w-[135px]" data-name="Line" />
        </div>
      </div>
      <Frame22 />
    </div>
  );
}