import svgPaths from "./svg-7v90d2jckm";
import imgUserProfileAvatar from "./68377e14dd864875525bfd83f7317b6fe6da5bdb.png";

function UserProfileAvatar() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="User Profile Avatar">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgUserProfileAvatar} />
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f2f4f6] relative rounded-[9999px] shrink-0 size-[64px]" data-name="Background+Border">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-[2px] relative rounded-[inherit] size-full">
        <UserProfileAvatar />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#0070ea] border-solid inset-0 pointer-events-none rounded-[9999px]" />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col h-[72px] items-start pb-[8px] relative shrink-0 w-[64px]" data-name="Margin">
      <BackgroundBorder />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        <p className="leading-[24px]">Alex Harrison</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#b9c7e4] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Premium Tier</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[101.81px]" data-name="Container">
      <Heading1 />
      <Container3 />
    </div>
  );
}

function BrandingUserAvatar() {
  return (
    <div className="relative shrink-0 w-full" data-name="Branding & User Avatar">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center px-[8px] py-[24px] relative size-full">
          <Margin />
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p20793584} fill="var(--fill-0, #B9C7E4)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#b9c7e4] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Dashboard</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-0 px-[16px] py-[8px] right-0 rounded-[8px] top-0" data-name="Link">
      <Container4 />
      <Container5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Container">
          <path d={svgPaths.p85bff00} fill="var(--fill-0, #B9C7E4)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#b9c7e4] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Profile</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-0 px-[16px] py-[8px] right-0 rounded-[8px] top-[44px]" data-name="Link">
      <Container6 />
      <Container7 />
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[20px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
        <g id="Container">
          <path d={svgPaths.p2a946800} fill="var(--fill-0, #FEFCFF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#fefcff] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">My Events</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="absolute bg-[#0070ea] content-stretch flex gap-[16px] items-center left-[4px] px-[16px] py-[8px] right-[-4px] rounded-[8px] top-[88px]" data-name="Link">
      <Container8 />
      <Container9 />
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p2940cd80} fill="var(--fill-0, #B9C7E4)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#b9c7e4] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Completed</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-0 px-[16px] py-[8px] right-0 rounded-[8px] top-[132px]" data-name="Link">
      <Container10 />
      <Container11 />
    </div>
  );
}

function Container12() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p164b49c0} fill="var(--fill-0, #B9C7E4)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#b9c7e4] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Notifications</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-0 px-[16px] py-[8px] right-0 rounded-[8px] top-[176px]" data-name="Link">
      <Container12 />
      <Container13 />
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[20px] relative shrink-0 w-[20.1px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1 20">
        <g id="Container">
          <path d={svgPaths.p3cdadd00} fill="var(--fill-0, #B9C7E4)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#b9c7e4] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Settings</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-0 px-[16px] py-[8px] right-0 rounded-[8px] top-[220px]" data-name="Link">
      <Container14 />
      <Container15 />
    </div>
  );
}

function NavItems() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Nav Items">
      <Link />
      <Link1 />
      <Link2 />
      <Link3 />
      <Link4 />
      <Link5 />
    </div>
  );
}

function NavItemsMargin() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Nav Items:margin">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center pt-[24px] relative size-full">
          <NavItems />
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p2816f2c0} fill="var(--fill-0, #B9C7E4)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#b9c7e4] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Help Center</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center px-[16px] py-[8px] relative size-full">
          <Container16 />
          <Container17 />
        </div>
      </div>
    </div>
  );
}

function FooterNav() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[17px] relative shrink-0 w-full" data-name="Footer Nav">
      <div aria-hidden="true" className="absolute border-[rgba(81,95,120,0.2)] border-solid border-t inset-0 pointer-events-none" />
      <Link6 />
    </div>
  );
}

function Container1() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative size-full">
        <BrandingUserAvatar />
        <NavItemsMargin />
        <FooterNav />
      </div>
    </div>
  );
}

function AsideBasedOnSharedComponentSideNavBar() {
  return (
    <div className="absolute bg-[#191c1e] content-stretch flex flex-col h-[1024px] items-start justify-center left-0 overflow-auto shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-0 w-[256px]" data-name="Aside - Based on Shared Component: SideNavBar">
      <Container1 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 1">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0059bb] text-[24px] whitespace-nowrap">
        <p className="leading-[32px]">Event Dashboard</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-full">
        <p className="leading-[normal]">Search events...</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#f2f4f6] content-stretch flex items-start justify-center overflow-clip pb-[6px] pt-[5px] px-[16px] relative rounded-[12px] shrink-0 w-[256px]" data-name="Input">
      <Container21 />
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute bottom-0 content-stretch flex flex-col items-start right-[16px] top-0" data-name="Container">
      <div className="relative shrink-0 size-[13.5px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5 13.5">
          <path d={svgPaths.p2500af80} fill="var(--fill-0, #515F78)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Input />
      <Container22 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#0059bb] content-stretch flex flex-col items-center justify-center px-[24px] py-[8px] relative rounded-[12px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Create New Event</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Container">
      <Container20 />
      <Button />
    </div>
  );
}

function Container18() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between max-w-[inherit] px-[32px] py-[8px] relative size-full">
          <Heading />
          <Container19 />
        </div>
      </div>
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(10,25,47,0.05)] flex flex-col items-start relative shrink-0 w-full z-[2]" data-name="Header - Top App Bar">
      <Container18 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Registered</p>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[32px] tracking-[-0.32px] whitespace-nowrap">
        <p className="leading-[40px]">24</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[79.7px]" data-name="Container">
      <Container25 />
      <Heading2 />
    </div>
  );
}

function Overlay() {
  return (
    <div className="h-[32.4px] relative shrink-0 w-[36px]" data-name="Overlay">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 32.4">
        <g id="Overlay">
          <rect fill="var(--fill-0, #0070EA)" fillOpacity="0.1" height="32.4" rx="8" width="36" />
          <path d={svgPaths.p1e286780} fill="var(--fill-0, #0059BB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container23() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container24 />
        <Overlay />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[7px] relative shrink-0 w-[11.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 7">
        <g id="Container">
          <path d={svgPaths.pde19380} fill="var(--fill-0, #00694D)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#00694d] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">+12% from last month</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Container27 />
        <Container28 />
      </div>
    </div>
  );
}

function Registered() {
  return (
    <div className="bg-white col-1 drop-shadow-[0px_4px_6px_rgba(10,25,47,0.05)] justify-self-stretch relative rounded-[12px] row-1 self-start shrink-0" data-name="Registered">
      <div aria-hidden="true" className="absolute border-[#0059bb] border-l-4 border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pl-[28px] pr-[24px] py-[24px] relative size-full">
        <Container23 />
        <Container26 />
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Upcoming</p>
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[32px] tracking-[-0.32px] whitespace-nowrap">
        <p className="leading-[40px]">08</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[74.92px]" data-name="Container">
      <Container31 />
      <Heading3 />
    </div>
  );
}

function Overlay1() {
  return (
    <div className="h-[38px] relative shrink-0 w-[36px]" data-name="Overlay">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 38">
        <g id="Overlay">
          <rect fill="var(--fill-0, #D2E0FE)" fillOpacity="0.5" height="38" rx="8" width="36" />
          <path d={svgPaths.p31e98d00} fill="var(--fill-0, #0070EA)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container29() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container30 />
        <Overlay1 />
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="relative shrink-0 size-[11.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
        <g id="Container">
          <path d={svgPaths.p29478120} fill="var(--fill-0, #515F78)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Next: Tech Summit (2d)</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Container33 />
        <Container34 />
      </div>
    </div>
  );
}

function Upcoming() {
  return (
    <div className="bg-white col-2 drop-shadow-[0px_4px_6px_rgba(10,25,47,0.05)] justify-self-stretch relative rounded-[12px] row-1 self-start shrink-0" data-name="Upcoming">
      <div aria-hidden="true" className="absolute border-[#0070ea] border-l-4 border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pl-[28px] pr-[24px] py-[24px] relative size-full">
        <Container29 />
        <Container32 />
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Completed</p>
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[32px] tracking-[-0.32px] whitespace-nowrap">
        <p className="leading-[40px]">156</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[80.25px]" data-name="Container">
      <Container37 />
      <Heading4 />
    </div>
  );
}

function Overlay2() {
  return (
    <div className="h-[37px] relative shrink-0 w-[38px]" data-name="Overlay">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 38 37">
        <g id="Overlay">
          <rect fill="var(--fill-0, #008562)" fillOpacity="0.1" height="37" rx="8" width="38" />
          <path d={svgPaths.p3eaeb596} fill="var(--fill-0, #00694D)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container35() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container36 />
        <Overlay2 />
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="relative shrink-0 size-[11.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
        <g id="Container">
          <path d={svgPaths.p2fa61280} fill="var(--fill-0, #00694D)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#00694d] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">All milestones achieved</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Container39 />
        <Container40 />
      </div>
    </div>
  );
}

function Completed() {
  return (
    <div className="bg-white col-3 drop-shadow-[0px_4px_6px_rgba(10,25,47,0.05)] justify-self-stretch relative rounded-[12px] row-1 self-start shrink-0" data-name="Completed">
      <div aria-hidden="true" className="absolute border-[#00694d] border-l-4 border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pl-[28px] pr-[24px] py-[24px] relative size-full">
        <Container35 />
        <Container38 />
      </div>
    </div>
  );
}

function StatSummaryCards() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[_144px] relative shrink-0 w-full" data-name="Stat Summary Cards">
      <Registered />
      <Upcoming />
      <Completed />
    </div>
  );
}

function Heading5() {
  return (
    <div className="relative shrink-0" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[24px] whitespace-nowrap">
          <p className="leading-[32px]">Upcoming Registered Events</p>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0059bb] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
          <p className="leading-[16px]">View All</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#c1c6d7] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[17px] pt-[16px] px-[24px] relative size-full">
          <Heading5 />
          <Button1 />
        </div>
      </div>
    </div>
  );
}

function Cell() {
  return (
    <div className="content-stretch flex flex-col items-start px-[24px] py-[16px] relative shrink-0 w-[419.78px]" data-name="Cell">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Event Name</p>
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="content-stretch flex flex-col items-start px-[24px] py-[16px] relative shrink-0 w-[203.44px]" data-name="Cell">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Date</p>
      </div>
    </div>
  );
}

function Cell2() {
  return (
    <div className="content-stretch flex flex-col items-start px-[24px] py-[16px] relative shrink-0 w-[196.52px]" data-name="Cell">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Status Badge</p>
      </div>
    </div>
  );
}

function Cell3() {
  return (
    <div className="content-stretch flex flex-col items-end px-[24px] py-[16px] relative shrink-0 w-[140.27px]" data-name="Cell">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] text-right tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Actions</p>
      </div>
    </div>
  );
}

function HeaderRow() {
  return (
    <div className="bg-[#f2f4f6] content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Header → Row">
      <Cell />
      <Cell1 />
      <Cell2 />
      <Cell3 />
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[20.071px] relative shrink-0 w-[20.047px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0467 20.0706">
        <g id="Container">
          <path d={svgPaths.p6551200} fill="var(--fill-0, #0059BB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Overlay3() {
  return (
    <div className="bg-[rgba(0,112,234,0.1)] content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[40px]" data-name="Overlay">
      <Container41 />
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Global Tech Summit 2024</p>
      </div>
    </div>
  );
}

function Data() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-[371.78px]" data-name="Data">
      <Overlay3 />
      <Container42 />
    </div>
  );
}

function Data1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[26.5px] pl-[48px] pr-[24px] pt-[26px] relative shrink-0 w-[227.44px]" data-name="Data">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Oct 24, 2024</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#0070ea] content-stretch flex items-center px-[8px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fefcff] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Confirmed</p>
      </div>
    </div>
  );
}

function Data2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[24.5px] pt-[24px] px-[24px] relative shrink-0 w-[196.52px]" data-name="Data">
      <Background />
    </div>
  );
}

function Button2() {
  return (
    <div className="h-[16px] relative shrink-0 w-[4px]" data-name="Button">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 16">
        <g id="Button">
          <path d={svgPaths.p3caf0c80} fill="var(--fill-0, #515F78)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Data3() {
  return (
    <div className="content-stretch flex flex-col items-end pb-[24.5px] pt-[24px] px-[24px] relative shrink-0 w-[140.27px]" data-name="Data">
      <Button2 />
    </div>
  );
}

function Row() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[24px] relative size-full">
          <Data />
          <Data1 />
          <Data2 />
          <Data3 />
        </div>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p2ef76100} fill="var(--fill-0, #00694D)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Overlay4() {
  return (
    <div className="bg-[rgba(0,133,98,0.1)] content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[40px]" data-name="Overlay">
      <Container43 />
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Design Thinking Workshop</p>
      </div>
    </div>
  );
}

function Data4() {
  return (
    <div className="relative shrink-0 w-[371.78px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Overlay4 />
        <Container44 />
      </div>
    </div>
  );
}

function Data5() {
  return (
    <div className="relative shrink-0 w-[227.44px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[48px] pr-[24px] py-[26.5px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[16px] whitespace-nowrap">
          <p className="leading-[normal]">Nov 02, 2024</p>
        </div>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#d2e0fe] content-stretch flex items-center px-[8px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#55637d] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Waitlisted</p>
      </div>
    </div>
  );
}

function Data6() {
  return (
    <div className="relative shrink-0 w-[196.52px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[24px] py-[24.5px] relative size-full">
        <Background1 />
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="h-[16px] relative shrink-0 w-[4px]" data-name="Button">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 16">
        <g id="Button">
          <path d={svgPaths.p3caf0c80} fill="var(--fill-0, #515F78)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Data7() {
  return (
    <div className="relative shrink-0 w-[140.27px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end px-[24px] py-[24.5px] relative size-full">
        <Button3 />
      </div>
    </div>
  );
}

function Row1() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#c1c6d7] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[24px] pt-px relative size-full">
          <Data4 />
          <Data5 />
          <Data6 />
          <Data7 />
        </div>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="h-[19px] relative shrink-0 w-[14px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 19">
        <g id="Container">
          <path d={svgPaths.p376fb300} fill="var(--fill-0, #0070EA)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Overlay5() {
  return (
    <div className="bg-[rgba(210,224,254,0.5)] content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[40px]" data-name="Overlay">
      <Container45 />
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Future of AI Expo</p>
      </div>
    </div>
  );
}

function Data8() {
  return (
    <div className="relative shrink-0 w-[371.78px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Overlay5 />
        <Container46 />
      </div>
    </div>
  );
}

function Data9() {
  return (
    <div className="relative shrink-0 w-[227.44px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[26px] pl-[48px] pr-[24px] pt-[26.5px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[16px] whitespace-nowrap">
          <p className="leading-[normal]">Nov 15, 2024</p>
        </div>
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#0070ea] content-stretch flex items-center px-[8px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fefcff] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Confirmed</p>
      </div>
    </div>
  );
}

function Data10() {
  return (
    <div className="relative shrink-0 w-[196.52px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[24px] pt-[24.5px] px-[24px] relative size-full">
        <Background2 />
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="h-[16px] relative shrink-0 w-[4px]" data-name="Button">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 16">
        <g id="Button">
          <path d={svgPaths.p3caf0c80} fill="var(--fill-0, #515F78)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Data11() {
  return (
    <div className="relative shrink-0 w-[140.27px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[24px] pt-[24.5px] px-[24px] relative size-full">
        <Button4 />
      </div>
    </div>
  );
}

function Row2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#c1c6d7] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[24px] pt-px relative size-full">
          <Data8 />
          <Data9 />
          <Data10 />
          <Data11 />
        </div>
      </div>
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Body">
      <Row />
      <Row1 />
      <Row2 />
    </div>
  );
}

function Table() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-auto relative shrink-0 w-full" data-name="Table">
      <HeaderRow />
      <Body />
    </div>
  );
}

function UpcomingRegisteredEventsTable() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shadow-[0px_4px_12px_0px_rgba(10,25,47,0.05)] shrink-0 w-full" data-name="Upcoming Registered Events Table">
      <HorizontalBorder />
      <Table />
    </div>
  );
}

function Heading6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[24px] w-full">
          <p className="leading-[32px]">Completed Events</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#c1c6d7] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pb-[17px] pt-[16px] px-[24px] relative size-full">
        <Heading6 />
      </div>
    </div>
  );
}

function Cell4() {
  return (
    <div className="content-stretch flex flex-col items-start px-[24px] py-[16px] relative shrink-0 w-[412.17px]" data-name="Cell">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Event Name</p>
      </div>
    </div>
  );
}

function Cell5() {
  return (
    <div className="content-stretch flex flex-col items-start px-[24px] py-[16px] relative shrink-0 w-[272.8px]" data-name="Cell">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Completion Date</p>
      </div>
    </div>
  );
}

function Cell6() {
  return (
    <div className="content-stretch flex flex-col items-end px-[24px] py-[16px] relative shrink-0 w-[203.02px]" data-name="Cell">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] text-right tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[16px]">Certificate</p>
      </div>
    </div>
  );
}

function HeaderRow1() {
  return (
    <div className="bg-[#f2f4f6] relative shrink-0 w-full" data-name="Header → Row">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center pl-[72.02px] relative size-full">
          <Cell4 />
          <Cell5 />
          <Cell6 />
        </div>
      </div>
    </div>
  );
}

function Data12() {
  return (
    <div className="h-[52px] relative shrink-0 w-[72.02px]" data-name="Data">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 72.02 52">
        <g id="Data">
          <path d={svgPaths.p2ff05800} fill="var(--fill-0, #00694D)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Data13() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[18.5px] pt-[18px] px-[24px] relative shrink-0 w-[412.17px]" data-name="Data">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Sustainable Energy Summit</p>
      </div>
    </div>
  );
}

function Data14() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[18.5px] pt-[18px] px-[24px] relative shrink-0 w-[272.8px]" data-name="Data">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Sep 12, 2024</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
        <g id="Container">
          <path d={svgPaths.p21f4d300} fill="var(--fill-0, #0059BB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Button">
      <Container47 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0059bb] text-[12px] text-center whitespace-nowrap">
        <p className="leading-[16px]">Download</p>
      </div>
    </div>
  );
}

function Data15() {
  return (
    <div className="content-stretch flex flex-col items-end pb-[18.5px] pt-[18px] px-[24px] relative shrink-0 w-[203.02px]" data-name="Data">
      <Button5 />
    </div>
  );
}

function Row3() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] opacity-80 relative shrink-0 w-full" data-name="Row">
      <Data12 />
      <Data13 />
      <Data14 />
      <Data15 />
    </div>
  );
}

function Data16() {
  return (
    <div className="h-[52px] relative shrink-0 w-[72.02px]" data-name="Data">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 72.02 52">
        <g id="Data">
          <path d={svgPaths.p2ff05800} fill="var(--fill-0, #00694D)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Data17() {
  return (
    <div className="relative shrink-0 w-[412.17px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[18px] pt-[18.5px] px-[24px] relative size-full">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#414754] text-[16px] whitespace-nowrap">
          <p className="leading-[normal]">Cloud Architecture Mastery</p>
        </div>
      </div>
    </div>
  );
}

function Data18() {
  return (
    <div className="relative shrink-0 w-[272.8px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[18px] pt-[18.5px] px-[24px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[16px] whitespace-nowrap">
          <p className="leading-[normal]">Aug 05, 2024</p>
        </div>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
        <g id="Container">
          <path d={svgPaths.p21f4d300} fill="var(--fill-0, #0059BB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button6() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Button">
      <Container48 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0059bb] text-[12px] text-center whitespace-nowrap">
        <p className="leading-[16px]">Download</p>
      </div>
    </div>
  );
}

function Data19() {
  return (
    <div className="relative shrink-0 w-[203.02px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[18px] pt-[18.5px] px-[24px] relative size-full">
        <Button6 />
      </div>
    </div>
  );
}

function Row4() {
  return (
    <div className="content-stretch flex items-start justify-center opacity-80 pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#c1c6d7] border-solid border-t inset-0 pointer-events-none" />
      <Data16 />
      <Data17 />
      <Data18 />
      <Data19 />
    </div>
  );
}

function Body1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Body">
      <Row3 />
      <Row4 />
    </div>
  );
}

function Table1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-auto relative shrink-0 w-full" data-name="Table">
      <HeaderRow1 />
      <Body1 />
    </div>
  );
}

function CompletedEventsTable() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shadow-[0px_4px_12px_0px_rgba(10,25,47,0.05)] shrink-0 w-full" data-name="Completed Events Table">
      <HorizontalBorder1 />
      <Table1 />
    </div>
  );
}

function DashboardContentGrid() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full z-[1]" data-name="Dashboard Content Grid">
      <div className="content-stretch flex flex-col gap-[24px] items-start max-w-[inherit] p-[32px] relative size-full">
        <StatSummaryCards />
        <UpcomingRegisteredEventsTable />
        <CompletedEventsTable />
      </div>
    </div>
  );
}

function MainContentArea() {
  return (
    <div className="bg-[#f7f9fb] content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-[1024px] min-w-px relative self-stretch" data-name="Main Content Area">
      <HeaderTopAppBar />
      <DashboardContentGrid />
    </div>
  );
}

function Container() {
  return (
    <div className="min-h-[1024px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row justify-center min-h-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center min-h-[inherit] pl-[256px] relative size-full">
          <AsideBasedOnSharedComponentSideNavBar />
          <MainContentArea />
        </div>
      </div>
    </div>
  );
}

export default function UserDashboard() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(248, 250, 252) 0%, rgb(248, 250, 252) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="User Dashboard">
      <Container />
    </div>
  );
}