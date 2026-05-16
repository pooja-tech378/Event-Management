import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();

  const handleNavigation = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const text = target.textContent?.trim();

    if (text === "Create New Event" || text === "Create Event") {
      navigate("/create-event");
    } else if (text === "Events") {
      navigate("/events");
    } else if (text === "Sign Up") {
      navigate("/dashboard");
    } else if (text === "Login") {
      navigate("/admin");
    }
  };

  return (
    <div onClick={handleNavigation} className="cursor-pointer">
      <div className="content-stretch flex flex-col gap-[40px] items-start pb-[24px] relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(247, 249, 251) 0%, rgb(247, 249, 251) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
        {/* Main Content */}
        <div className="h-[1644px] relative shrink-0 w-full">
          {/* Hero Section */}
          <div className="absolute bg-[#191c1e] content-stretch flex h-[600px] items-center justify-center left-0 overflow-clip right-0 top-[64px]">
            <div className="absolute inset-0 opacity-40">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[213.33%] left-0 max-w-none top-[-56.67%] w-full" src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&h=900&fit=crop" />
              </div>
            </div>
            <div className="flex-[1_0_0] max-w-[1440px] min-w-px relative">
              <div className="content-stretch flex flex-col items-start max-w-[inherit] px-[32px] relative size-full">
                <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[672px] relative shrink-0 w-[672px]">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[48px] text-white tracking-[-0.96px] w-full">
                      <p className="leading-[56px]">Plan Your Perfect Event</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b9c7e4] text-[18px] w-full">
                      <p className="leading-[28px] mb-0">The executive-level tool for high-performance orchestration. Scale your</p>
                      <p className="leading-[28px] mb-0">seminars, conferences, and workshops with precision and frictionless data</p>
                      <p className="leading-[28px]">visualization.</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[16px] items-start pt-[24px] relative shrink-0 w-full">
                    <div className="bg-[#0059bb] content-stretch flex gap-[8px] items-center px-[40px] py-[16px] relative rounded-[12px] shrink-0 hover:bg-[#004a99] transition-colors">
                      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.02px_0_0] rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
                      <svg className="relative shrink-0 size-[20px]" fill="none" viewBox="0 0 20 20">
                        <path d="M10 4.167v11.666M4.167 10h11.666" stroke="white" strokeWidth="1.667" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[0.7px] whitespace-nowrap">
                        <p className="leading-[16px]">Create New Event</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-center justify-center pb-[20.5px] pt-[19.5px] px-[42px] relative rounded-[12px] shrink-0 hover:bg-[rgba(216,226,255,0.1)] transition-colors" style={{ border: "2px solid #d8e2ff" }}>
                      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#d8e2ff] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
                        <p className="leading-[16px]">Explore Schedule</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Categories Section */}
          <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-0 max-w-[1440px] px-[32px] py-[40px] right-0 top-[664px]">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[32px] tracking-[-0.32px] w-full">
                <p className="leading-[40px]">Event Categories</p>
              </div>
              <div className="content-stretch flex flex-col h-[8px] items-start pt-[4px] relative shrink-0 w-[80px]">
                <div className="bg-[#0059bb] h-[4px] relative shrink-0 w-[80px]" />
              </div>
            </div>

            {/* Category Grid */}
            <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[__194px_194px] relative shrink-0 w-full">
              {[
                { title: "Symposium", desc: "Collaborative academic exchange platforms designed for depth and intellectual rigor.", color: "#0070ea", icon: "🎓" },
                { title: "Cultural", desc: "Immersive artistic and traditional showcases that celebrate diversity and community.", color: "#008562", icon: "🎨" },
                { title: "Seminar", desc: "Focused learning sessions with industry leaders and innovative educational structures.", color: "#0070ea", icon: "📚" },
                { title: "Conferences", desc: "Large-scale networking and keynote summits for corporate and global strategic alignment.", color: "#191c1e", icon: "🏢" },
                { title: "Workshops", desc: "Hands-on technical sessions providing practical skills in a high-density learning environment.", color: "#008562", icon: "🔧" },
                { title: "MoU Signing", desc: "Formal partnership inaugurations and strategic agreement ceremonies with executive focus.", color: "#0070ea", icon: "✍️" },
              ].map((cat, i) => (
                <div key={i} className="bg-white drop-shadow-[0px_4px_6px_rgba(10,25,47,0.05)] relative rounded-[16px] border border-[rgba(193,198,215,0.3)]">
                  <div className="content-stretch flex flex-col gap-[8px] items-start p-[25px] relative size-full">
                    <div className="relative rounded-[12px] shrink-0 size-[48px] flex items-center justify-center text-2xl" style={{ backgroundColor: cat.color }}>
                      {cat.icon}
                    </div>
                    <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[24px] w-full pt-[8px]">
                      <p className="leading-[32px]">{cat.title}</p>
                    </div>
                    <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] w-full">
                      <p className="leading-[20px]">{cat.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Timeline Section */}
          <div className="absolute bg-[rgba(242,244,246,0.5)] content-stretch flex flex-col items-start left-0 max-w-[1440px] px-[32px] py-[40px] right-0 rounded-[16px] top-[1228px]">
            <div className="content-stretch flex gap-[40px] h-[336px] items-start justify-center relative shrink-0 w-full">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative self-stretch">
                <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[32px] tracking-[-0.32px] w-full">
                  <p className="leading-[40px]">Upcoming Highlights</p>
                </div>
                <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
                  {[
                    { time: "10:00 AM — LIVE", title: "Global Tech Summit Opening", loc: "Main Hall • Auditorium A", status: "live" },
                    { time: "01:30 PM — UPCOMING", title: "AI Research Symposium", loc: "Innovation Wing • Room 402", status: "upcoming" },
                    { time: "04:00 PM — SCHEDULED", title: "Corporate Partnership Dinner", loc: "Sky Lounge • Level 12", status: "scheduled" },
                  ].map((event, i) => (
                    <div key={i} className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0">
                        <div className={`relative rounded-[9999px] shrink-0 size-[16px] border-2 border-white ${event.status === 'live' ? 'bg-[#008562]' : event.status === 'upcoming' ? 'bg-[#0059bb]' : 'bg-[rgba(81,95,120,0.2)]'}`} />
                        {i < 2 && <div className="bg-[rgba(81,95,120,0.2)] flex-[1_0_0] min-h-px relative w-[2px]" />}
                      </div>
                      <div className="relative self-stretch shrink-0">
                        <div className="content-stretch flex flex-col items-start pb-[24px] relative size-full">
                          <div className={`flex flex-col font-['Inter:${event.status === 'live' ? 'Bold' : 'Medium'}',sans-serif] ${event.status === 'live' ? 'font-bold' : 'font-medium'} justify-center leading-[0] not-italic relative shrink-0 text-[${event.status === 'live' ? '#00694d' : '#515f78'}] text-[12px] whitespace-nowrap`}>
                            <p className="leading-[16px]">{event.time}</p>
                          </div>
                          <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[18px] whitespace-nowrap">
                            <p className="leading-[28px]">{event.title}</p>
                          </div>
                          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] whitespace-nowrap">
                            <p className="leading-[20px]">{event.loc}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative self-stretch">
                <div className="bg-[rgba(255,255,255,0)] relative rounded-[16px] shrink-0 w-full border border-[rgba(193,198,215,0.2)] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]">
                  <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full">
                    <div className="h-[328.75px] relative shrink-0 w-full overflow-hidden rounded-[16px]">
                      <img alt="" className="absolute h-full w-full object-cover" src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#191c1e] content-stretch flex flex-col items-start py-[40px] relative shrink-0 w-full">
          <div className="max-w-[1440px] relative shrink-0 w-full">
            <div className="flex flex-row items-center max-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-between max-w-[inherit] pl-[32px] pr-[32.02px] relative size-full">
                <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#d8e2ff] text-[16px] whitespace-nowrap">
                  <p className="leading-[24px]">EventOrchestrator</p>
                </div>
                <div className="content-stretch flex gap-[24px] h-[16px] items-start relative shrink-0">
                  {["Privacy Policy", "Terms of Service", "Contact Support"].map((link) => (
                    <div key={link} className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#b9c7e4] text-[14px] tracking-[0.7px] whitespace-nowrap hover:text-white transition-colors">
                      <p className="leading-[16px]">{link}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b9c7e4] text-[14px] whitespace-nowrap opacity-60">
                  <p className="leading-[20px]">© 2024 EventOrchestrator. All rights reserved.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="absolute bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(10,25,47,0.05)] flex flex-col items-start left-0 top-0 w-full z-10">
          <div className="max-w-[1440px] relative shrink-0 w-full">
            <div className="flex flex-row items-center max-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-between max-w-[inherit] px-[32px] py-[8px] relative size-full">
                <div className="content-stretch flex gap-[40px] items-center relative shrink-0">
                  <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0059bb] text-[24px] whitespace-nowrap">
                    <p className="leading-[32px]">EventOrchestrator</p>
                  </div>
                  <div className="content-stretch flex gap-[24px] items-center relative shrink-0">
                    <div className="content-stretch flex flex-col items-start pb-[6px] relative shrink-0 border-b-2 border-[#0059bb]">
                      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0059bb] text-[14px] tracking-[0.7px] whitespace-nowrap">
                        <p className="leading-[16px]">Home</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 hover:text-[#0059bb] transition-colors">
                      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap hover:text-[#0059bb]">
                        <p className="leading-[16px]">Events</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0">
                      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#515f78] text-[14px] tracking-[0.7px] whitespace-nowrap hover:text-[#0059bb] transition-colors">
                        <p className="leading-[16px]">About</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
                  <div className="content-stretch flex flex-col items-center justify-center px-[16px] py-[8px] relative shrink-0 hover:bg-[#f7f9fb] transition-colors rounded-lg">
                    <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0059bb] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
                      <p className="leading-[16px]">Login</p>
                    </div>
                  </div>
                  <div className="bg-[#0059bb] content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center px-[24px] py-[8px] relative rounded-[12px] shrink-0 hover:bg-[#004a99] transition-colors">
                    <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[0.7px] whitespace-nowrap">
                      <p className="leading-[16px]">Sign Up</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
