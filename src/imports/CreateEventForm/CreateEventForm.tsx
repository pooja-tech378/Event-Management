import svgPaths from "./svg-zfr1gs5wuu";
import imgBannerPlaceholder from "./975f2ebee6630f299acf87cd0345fe8a389e0ec7.png";

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0059bb] text-[24px] whitespace-nowrap">
        <p className="leading-[32px]">EventOrchestrator</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Home</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[6px] relative shrink-0" data-name="Link">
      <div aria-hidden="true" className="absolute border-[#0059bb] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0059bb] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Events</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">About</p>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Nav">
      <Link />
      <Link1 />
      <Link2 />
    </div>
  );
}

function NavMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[40px] relative shrink-0" data-name="Nav:margin">
      <Nav />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Container2 />
      <NavMargin />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center px-[16px] py-[8px] relative shrink-0" data-name="Button">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Login</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#0070ea] content-stretch flex flex-col items-center justify-center px-[24px] py-[8px] relative rounded-[12px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#fefcff] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Sign Up</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}

function Container() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between max-w-[inherit] px-[32px] py-[8px] relative size-full">
          <Container1 />
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function HeaderTopNavBar() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(10,25,47,0.05)] flex flex-col items-start relative shrink-0 w-full" data-name="Header - TopNavBar">
      <Container />
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[13.5px] relative shrink-0 w-[12px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 13.5">
        <g id="Container">
          <path d={svgPaths.p1db01d20} fill="var(--fill-0, #515F78)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Dashboard</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[9px] relative shrink-0 w-[5.55px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.55 9">
        <g id="Container">
          <path d={svgPaths.p4874b00} fill="var(--fill-0, #515F78)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Events</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[9px] relative shrink-0 w-[5.55px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.55 9">
        <g id="Container">
          <path d={svgPaths.p4874b00} fill="var(--fill-0, #515F78)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Create Event</p>
      </div>
    </div>
  );
}

function NavBreadcrumbs() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Nav - Breadcrumbs">
      <Container4 />
      <Link3 />
      <Container5 />
      <Link4 />
      <Container6 />
      <Container7 />
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[24px] w-full">
          <p className="leading-[32px]">Create New Event</p>
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] w-full">
          <p className="leading-[20px]">Provide the essential details to orchestrate your professional event.</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(193,198,215,0.3)] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col gap-[4px] items-start pb-[25px] pt-[24px] px-[24px] relative size-full">
        <Heading />
        <Container8 />
      </div>
    </div>
  );
}

function BannerPlaceholder() {
  return (
    <div className="absolute inset-[2px] opacity-10" data-name="Banner placeholder">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[448.94%] left-0 max-w-none top-[-174.47%] w-full" src={imgBannerPlaceholder} />
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-[#efefef] relative shrink-0" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip px-[8px] py-[3px] relative rounded-[inherit] size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center whitespace-nowrap">
          <p className="leading-[24px]">Choose File</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-black border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Input() {
  return (
    <div className="absolute inset-[2px] opacity-0" data-name="Input">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center overflow-clip pb-[158px] relative rounded-[inherit] size-full">
        <Input1 />
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">No file chosen</p>
        </div>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="h-[48px] relative shrink-0 w-[32px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 48">
        <g id="Margin">
          <path d={svgPaths.p3c514a00} fill="var(--fill-0, #0059BB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Click or drag to upload event banner</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#717786] text-[12px] whitespace-nowrap">
        <p className="leading-[24px]">Recommended: 1600x900px (JPG, PNG)</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Margin />
        <Container10 />
        <Margin1 />
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f2f4f6] h-[192px] relative rounded-[12px] shrink-0 w-full" data-name="Background+Border">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip p-[2px] relative rounded-[inherit] size-full">
        <BannerPlaceholder />
        <Input />
        <Container9 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#c1c6d7] border-dashed inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function BannerUpload() {
  return (
    <div className="content-stretch flex flex-col gap-[8.5px] items-start relative shrink-0 w-full" data-name="Banner Upload">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Event Banner</p>
      </div>
      <BackgroundBorder />
    </div>
  );
}

function Container12() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(113,119,134,0.6)] w-full">
          <p className="leading-[normal]">e.g. Global Tech Summit 2024</p>
        </div>
      </div>
    </div>
  );
}

function Input2() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[17px] py-[19px] relative size-full">
          <Container12 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container11() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8.5px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Event Name</p>
      </div>
      <Input2 />
    </div>
  );
}

function Image() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="image">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="image">
          <path d="M7.2 9.6L12 14.4L16.8 9.6" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
      </svg>
    </div>
  );
}

function Container14() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[16px] w-full">
          <p className="leading-[24px]">Select Category</p>
        </div>
      </div>
    </div>
  );
}

function Options() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[12px] shrink-0 w-full" data-name="Options">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[17px] relative size-full">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip pl-[379px] pr-[9px] py-[17px] relative rounded-[inherit] size-full">
            <Image />
          </div>
          <Container14 />
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8.5px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Event Type</p>
      </div>
      <Options />
    </div>
  );
}

function BasicInfoGrid() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_82px] relative shrink-0 w-full" data-name="Basic Info Grid">
      <Container11 />
      <Container13 />
    </div>
  );
}

function Container17() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[16px] w-full">
          <p className="leading-[normal]">Mumbai, India</p>
        </div>
      </div>
    </div>
  );
}

function Input3() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pl-[45px] pr-[17px] py-[19px] relative size-full">
          <Container17 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute bottom-[29.31%] content-stretch flex flex-col items-start left-[16px] top-[29.31%]" data-name="Container">
      <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
          <path d={svgPaths.p1869180} fill="var(--fill-0, #717786)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input3 />
      <Container18 />
    </div>
  );
}

function Container15() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8.5px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Location (City)</p>
      </div>
      <Container16 />
    </div>
  );
}

function Container20() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[16px] w-full">
          <p className="leading-[normal]">The Grand Ballroom, Level 4</p>
        </div>
      </div>
    </div>
  );
}

function Input4() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[17px] py-[19px] relative size-full">
          <Container20 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container19() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8.5px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Venue Address</p>
      </div>
      <Input4 />
    </div>
  );
}

function LocationAddress() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_82px] relative shrink-0 w-full" data-name="Location & Address">
      <Container15 />
      <Container19 />
    </div>
  );
}

function Container21() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[16px] w-full">
          <p className="leading-[24px]">Describe the core objectives, speakers, and agenda...</p>
        </div>
      </div>
    </div>
  );
}

function Textarea() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[12px] shrink-0 w-full" data-name="Textarea">
      <div className="flex flex-row justify-center overflow-auto size-full">
        <div className="content-stretch flex items-start justify-center pb-[89px] pt-[17px] px-[17px] relative size-full">
          <Container21 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Description() {
  return (
    <div className="content-stretch flex flex-col gap-[8.5px] items-start relative shrink-0 w-full" data-name="Description">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Description</p>
      </div>
      <Textarea />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative self-stretch shrink-0 text-[#191c1e] text-[16px] w-[167.25px] whitespace-nowrap" data-name="Paragraph">
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-px top-[12px]">
        <p className="leading-[24px]">mm</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[30.03px] top-[12px]">
        <p className="leading-[24px]">/</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[36.8px] top-[12px]">
        <p className="leading-[24px]">dd</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[57.39px] top-[12px]">
        <p className="leading-[24px]">/</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[64.16px] top-[12px]">
        <p className="leading-[24px]">yyyy</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[101.13px] top-[12px]">
        <p className="leading-[24px]">{`, `}</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[111.23px] top-[12px]">
        <p className="leading-[24px]">--</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[126.95px] top-[12px]">
        <p className="leading-[24px]">:</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[132.56px] top-[12px]">
        <p className="leading-[24px]">--</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[151.53px] top-[12px]">
        <p className="leading-[24px]">--</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[24px] items-start min-w-px overflow-clip relative" data-name="Container">
      <Paragraph />
    </div>
  );
}

function Image1() {
  return <div className="h-[15px] relative shrink-0 w-[16px]" data-name="image" />;
}

function ButtonMenu() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip p-[2px] relative shrink-0 size-[20px]" data-name="Button menu">
      <Image1 />
    </div>
  );
}

function Container24() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Container25 />
        <ButtonMenu />
      </div>
    </div>
  );
}

function Input5() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pl-[45px] pr-[17px] py-[17px] relative size-full">
          <Container24 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute bottom-[29.31%] content-stretch flex flex-col items-start left-[16px] top-[29.31%]" data-name="Container">
      <div className="h-[20px] relative shrink-0 w-[18px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
          <path d={svgPaths.p2a946800} fill="var(--fill-0, #717786)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input5 />
      <Container26 />
    </div>
  );
}

function Container22() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8.5px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">{`Start Date & Time`}</p>
      </div>
      <Container23 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative self-stretch shrink-0 text-[#191c1e] text-[16px] w-[167.25px] whitespace-nowrap" data-name="Paragraph">
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-px top-[12px]">
        <p className="leading-[24px]">mm</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[30.03px] top-[12px]">
        <p className="leading-[24px]">/</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[36.8px] top-[12px]">
        <p className="leading-[24px]">dd</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[57.39px] top-[12px]">
        <p className="leading-[24px]">/</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[64.16px] top-[12px]">
        <p className="leading-[24px]">yyyy</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[101.13px] top-[12px]">
        <p className="leading-[24px]">{`, `}</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[111.23px] top-[12px]">
        <p className="leading-[24px]">--</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[126.95px] top-[12px]">
        <p className="leading-[24px]">:</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[132.56px] top-[12px]">
        <p className="leading-[24px]">--</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[151.53px] top-[12px]">
        <p className="leading-[24px]">--</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[24px] items-start min-w-px overflow-clip relative" data-name="Container">
      <Paragraph1 />
    </div>
  );
}

function Image2() {
  return <div className="h-[15px] relative shrink-0 w-[16px]" data-name="image" />;
}

function ButtonMenu1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip p-[2px] relative shrink-0 size-[20px]" data-name="Button menu">
      <Image2 />
    </div>
  );
}

function Container29() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Container30 />
        <ButtonMenu1 />
      </div>
    </div>
  );
}

function Input6() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pl-[45px] pr-[17px] py-[17px] relative size-full">
          <Container29 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute bottom-[29.31%] content-stretch flex flex-col items-start left-[16px] top-[29.31%]" data-name="Container">
      <div className="h-[22px] relative shrink-0 w-[20px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 22">
          <path d={svgPaths.p234d0e00} fill="var(--fill-0, #717786)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input6 />
      <Container31 />
    </div>
  );
}

function Container27() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8.5px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">{`End Date & Time`}</p>
      </div>
      <Container28 />
    </div>
  );
}

function DateTimeRange() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_82px] relative shrink-0 w-full" data-name="Date & Time Range">
      <Container22 />
      <Container27 />
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[45px] overflow-clip right-[32px] top-[19px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">500</p>
      </div>
    </div>
  );
}

function Container36() {
  return <div className="flex-[1_0_0] h-[24px] min-w-px relative" data-name="Container" />;
}

function RectangleAlignStretch() {
  return (
    <div className="content-stretch flex h-full items-start relative shrink-0" data-name="Rectangle:align-stretch">
      <div className="h-full min-w-[15px] opacity-0 relative shrink-0 w-[15px]" data-name="Rectangle" />
    </div>
  );
}

function Container35() {
  return (
    <div className="absolute content-stretch flex items-center left-[45px] right-[17px] top-[17px]" data-name="Container">
      <Container36 />
      <div className="flex flex-row items-center self-stretch">
        <RectangleAlignStretch />
      </div>
    </div>
  );
}

function Input7() {
  return (
    <div className="bg-[#f1f5f9] h-[58px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Container34 />
        <Container35 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute bottom-[29.31%] content-stretch flex flex-col items-start left-[16px] top-[29.31%]" data-name="Container">
      <div className="h-[12px] relative shrink-0 w-[24px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 12">
          <path d={svgPaths.p5df3d80} fill="var(--fill-0, #717786)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input7 />
      <Container37 />
    </div>
  );
}

function Container32() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8.5px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Max Capacity</p>
      </div>
      <Container33 />
    </div>
  );
}

function Container40() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[45px] overflow-clip right-[32px] top-[19px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">4,999</p>
      </div>
    </div>
  );
}

function Container42() {
  return <div className="flex-[1_0_0] h-[24px] min-w-px relative" data-name="Container" />;
}

function RectangleAlignStretch1() {
  return (
    <div className="content-stretch flex h-full items-start relative shrink-0" data-name="Rectangle:align-stretch">
      <div className="h-full min-w-[15px] opacity-0 relative shrink-0 w-[15px]" data-name="Rectangle" />
    </div>
  );
}

function Container41() {
  return (
    <div className="absolute content-stretch flex items-center left-[45px] right-[17px] top-[17px]" data-name="Container">
      <Container42 />
      <div className="flex flex-row items-center self-stretch">
        <RectangleAlignStretch1 />
      </div>
    </div>
  );
}

function Input8() {
  return (
    <div className="bg-[#f1f5f9] h-[58px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Container40 />
        <Container41 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container43() {
  return (
    <div className="absolute bottom-[29.31%] content-stretch flex flex-col items-start left-[16px] top-[29.31%]" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#717786] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">₹</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input8 />
      <Container43 />
    </div>
  );
}

function Container38() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8.5px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Ticket Price (₹)</p>
      </div>
      <Container39 />
    </div>
  );
}

function CapacityPricing() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_82px] relative shrink-0 w-full" data-name="Capacity & Pricing">
      <Container32 />
      <Container38 />
    </div>
  );
}

function Container46() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[16px] w-full">
          <p className="leading-[normal]">support@event.com</p>
        </div>
      </div>
    </div>
  );
}

function Input9() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pl-[45px] pr-[17px] py-[19px] relative size-full">
          <Container46 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container47() {
  return (
    <div className="absolute bottom-[29.31%] content-stretch flex flex-col items-start left-[16px] top-[29.31%]" data-name="Container">
      <div className="h-[16px] relative shrink-0 w-[20px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
          <path d={svgPaths.p13e73800} fill="var(--fill-0, #717786)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input9 />
      <Container47 />
    </div>
  );
}

function Container44() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8.5px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Contact Email</p>
      </div>
      <Container45 />
    </div>
  );
}

function Container50() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[16px] w-full">
          <p className="leading-[normal]">+91 98765 43210</p>
        </div>
      </div>
    </div>
  );
}

function Input10() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pl-[45px] pr-[17px] py-[19px] relative size-full">
          <Container50 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container51() {
  return (
    <div className="absolute bottom-[29.31%] content-stretch flex flex-col items-start left-[16px] top-[29.31%]" data-name="Container">
      <div className="relative shrink-0 size-[18px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
          <path d={svgPaths.p143e1930} fill="var(--fill-0, #717786)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input10 />
      <Container51 />
    </div>
  );
}

function Container48() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8.5px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Contact Phone</p>
      </div>
      <Container49 />
    </div>
  );
}

function ContactInfo() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_82px] relative shrink-0 w-full" data-name="Contact Info">
      <Container44 />
      <Container48 />
    </div>
  );
}

function Button2() {
  return (
    <div className="relative rounded-[12px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(81,95,120,0.3)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[41px] py-[17px] relative size-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
          <p className="leading-[16px]">Cancel</p>
        </div>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="relative shrink-0 size-[16.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="Container">
          <path d={svgPaths.p2f06d100} fill="var(--fill-0, #FEFCFF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#0070ea] relative rounded-[12px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[40px] py-[16px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.33px_-0.33px_0] rounded-[12px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]" data-name="Button:shadow" />
        <Container52 />
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#fefcff] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
          <p className="leading-[16px]">Create Event</p>
        </div>
      </div>
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex gap-[15.99px] items-center justify-end pt-[25px] relative shrink-0 w-full" data-name="Actions">
      <div aria-hidden="true" className="absolute border-[rgba(193,198,215,0.3)] border-solid border-t inset-0 pointer-events-none" />
      <Button2 />
      <Button3 />
    </div>
  );
}

function Form() {
  return (
    <div className="relative shrink-0 w-full" data-name="Form">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <BannerUpload />
        <BasicInfoGrid />
        <LocationAddress />
        <Description />
        <DateTimeRange />
        <CapacityPricing />
        <ContactInfo />
        <Actions />
      </div>
    </div>
  );
}

function SectionMainFormCard() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip pb-[16px] relative rounded-[16px] shadow-[0px_4px_12px_0px_rgba(10,25,47,0.05)] shrink-0 w-full" data-name="Section - Main Form Card">
      <HorizontalBorder />
      <Form />
    </div>
  );
}

function Main() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start max-w-[896px] relative shrink-0 w-[896px]" data-name="Main">
      <NavBreadcrumbs />
      <SectionMainFormCard />
    </div>
  );
}

export default function CreateEventForm() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-center pb-[86px] relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(247, 249, 251) 0%, rgb(247, 249, 251) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Create Event Form">
      <HeaderTopNavBar />
      <Main />
    </div>
  );
}