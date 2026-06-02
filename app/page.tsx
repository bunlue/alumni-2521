"use client";

import { useState, useEffect } from "react";

// ============================================================
// MOCK DATA — ตอน integrate จริงให้แทนด้วย Supabase queries
// ============================================================
const MOCK_STATS = { members: 287, events: 12, campaigns: 4 };

const MOCK_EVENTS = [
  {
    id: 1,
    title: "งานเลี้ยงสังสรรค์ประจำปี 2568",
    event_date: "2025-07-15",
    location: "โรงแรมแกรนด์ไฮแอท กรุงเทพฯ",
    registrations: 48,
    emoji: "🍽️",
    color: "#E1F5EE",
    accent: "#0F6E56",
  },
  {
    id: 2,
    title: "กอล์ฟการกุศล รุ่น 21",
    event_date: "2025-08-22",
    location: "ABC Golf Club",
    registrations: 24,
    emoji: "⛳",
    color: "#FAEEDA",
    accent: "#854F0B",
  },
];

const MOCK_MEMBERS = [
  { id: 1, full_name: "สมชาย วงศ์วิวัฒน์", faculty_dept: "วิศวกรรมไฟฟ้า", initials: "สช", color: "#DBEAFE" },
  { id: 2, full_name: "วราวุธ รัตนชัย",    faculty_dept: "วิศวกรรมโยธา",    initials: "วร", color: "#D1FAE5" },
  { id: 3, full_name: "ประวิทย์ สุขใจ",    faculty_dept: "วิศวกรรมเครื่องกล", initials: "ปว", color: "#FEF3C7" },
  { id: 4, full_name: "นภดล ศิริพงษ์",    faculty_dept: "วิศวกรรมเคมี",    initials: "นภ", color: "#FCE7F3" },
];

const MOCK_CAMPAIGNS = [
  {
    id: 1,
    title: "เพื่อนช่วยเพื่อน",
    description: "ช่วยเหลือเพื่อนร่วมรุ่นที่ประสบปัญหา",
    total: 65000,
    donors: 23,
    pct: 65,
    icon: "🤝",
    color: "#FFF1F2",
    bar: "#F43F5E",
  },
  {
    id: 2,
    title: "ร่วมทำบุญงานศพ",
    description: "ร่วมไว้อาลัยและทำบุญอุทิศแด่เพื่อน",
    total: 42000,
    donors: 18,
    pct: 42,
    icon: "🙏",
    color: "#FFFBEB",
    bar: "#F59E0B",
  },
];

// ============================================================
// HELPERS
// ============================================================
function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("th-TH", {
    day: "numeric", month: "short", year: "numeric",
  });
}

/* function formatBaht(n) {
  return n.toLocaleString("th-TH") + " ฿";
} */
function formatBaht(amount: number): string {
  return new Intl.NumberFormat('th-TH', { 
    style: 'currency', 
    currency: 'THB' 
  }).format(amount);
}
// ============================================================
// SUB-COMPONENTS
// ============================================================

function Navbar({ scrolled }: { scrolled: boolean }) {
  return (
    <nav
      style={{
        position: "sticky", top: 0, zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.95)" : "white",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: "1px solid #F1F0EB",
        transition: "all 0.3s",
      }}
    >
      <div style={{
        maxWidth: 1024, margin: "0 auto",
        padding: "0 24px",
        height: 56,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: "linear-gradient(135deg, #1E3A5F, #2563EB)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontWeight: 700, fontSize: 12,
            fontFamily: "'Noto Serif Thai', serif",
            boxShadow: "0 2px 8px rgba(37,99,235,0.3)",
          }}>วศ</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#1C1917", lineHeight: 1.2 }}>
              วิศวะจุฬา 21
            </div>
            <div style={{ fontSize: 11, color: "#78716C" }}>
              ศิษย์เก่า รุ่น 2521
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {["สมาชิก", "กิจกรรม", "บริจาค", "ภาพกิจกรรม"].map((label) => (
            <a key={label} href="#"
              style={{
                fontSize: 13, color: "#57534E", textDecoration: "none",
                fontWeight: 400,
                transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.target as HTMLElement).style.color = "#1C1917"}
              onMouseLeave={e =>(e.target as HTMLElement).style.color = "#57534E"}
            >{label}</a>
          ))}
          <a href="/login" style={{
            fontSize: 13, padding: "6px 16px",
            borderRadius: 8, border: "1px solid #E7E5E4",
            color: "#1C1917", textDecoration: "none",
            fontWeight: 500, background: "white",
            transition: "all 0.2s",
            boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
          }}
            onMouseEnter={e => { (e.target as HTMLElement).style.background = "#F5F4F2"; (e.target as HTMLElement).style.borderColor = "#D6D3D1"; }}
            onMouseLeave={e => { (e.target as HTMLElement).style.background = "white"; (e.target as HTMLElement).style.borderColor = "#E7E5E4"; }}
          >เข้าสู่ระบบ</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <div style={{
      background: "linear-gradient(135deg, #1E3A5F 0%, #1E40AF 60%, #1D4ED8 100%)",
      padding: "56px 24px 48px",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* decorative circles */}
      {[
        { w: 300, h: 300, top: -120, right: -80, opacity: 0.06 },
        { w: 200, h: 200, bottom: -80, left: -60, opacity: 0.05 },
        { w: 150, h: 150, top: 20, left: "30%", opacity: 0.04 },
      ].map((s, i) => (
        <div key={i} style={{
          position: "absolute", borderRadius: "50%",
          background: "white",
          width: s.w, height: s.h,
          top: s.top, bottom: s.bottom,
          left: s.left, right: s.right,
          opacity: s.opacity, pointerEvents: "none",
        }} />
      ))}

      <div style={{ position: "relative", maxWidth: 560, margin: "0 auto" }}>
        <div style={{
          display: "inline-block",
          background: "rgba(255,255,255,0.15)",
          color: "rgba(255,255,255,0.9)",
          fontSize: 12, fontWeight: 500,
          padding: "4px 14px", borderRadius: 20,
          marginBottom: 20,
          border: "1px solid rgba(255,255,255,0.2)",
          backdropFilter: "blur(4px)",
        }}>
          🎓 ศิษย์เก่าวิศวกรรมศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย รุ่น 2521
        </div>

        <h1 style={{
          fontSize: 32, fontWeight: 700, color: "white",
          lineHeight: 1.3, marginBottom: 16,
          fontFamily: "'Noto Serif Thai', serif",
          textShadow: "0 2px 12px rgba(0,0,0,0.2)",
        }}>
          ยินดีต้อนรับกลับบ้าน<br />
          <span style={{ color: "#93C5FD" }}>วิศวะจุฬา รุ่น 2521</span>
        </h1>

        <p style={{
          fontSize: 15, color: "rgba(255,255,255,0.8)",
          lineHeight: 1.7, marginBottom: 28,
        }}>
          พื้นที่สำหรับติดต่อ แบ่งปัน และร่วมกิจกรรม<br />
          กับเพื่อนร่วมรุ่นกว่า 300 คน
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <a href="/members" style={{
            padding: "10px 24px", borderRadius: 8,
            background: "white", color: "#1E3A5F",
            fontWeight: 600, fontSize: 14, textDecoration: "none",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "transform 0.2s",
          }}
            onMouseEnter={e => (e.target as HTMLElement).style.transform = "translateY(-1px)"}
            onMouseLeave={e => (e.target as HTMLElement).style.transform = "translateY(0)"}
          >ดูทำเนียบสมาชิก</a>
          <a href="/events" style={{
            padding: "10px 24px", borderRadius: 8,
            background: "rgba(255,255,255,0.15)", color: "white",
            fontWeight: 500, fontSize: 14, textDecoration: "none",
            border: "1px solid rgba(255,255,255,0.3)",
            backdropFilter: "blur(4px)",
            transition: "background 0.2s",
          }}
            onMouseEnter={e => (e.target as HTMLElement).style.background = "rgba(255,255,255,0.25)"}
            onMouseLeave={e => (e.target as HTMLElement).style.background = "rgba(255,255,255,0.15)"}
          >ดูกิจกรรม</a>
        </div>
      </div>
    </div>
  );
}

// กำหนด interface สำหรับ stats
interface StatsBarProps {
  stats: {
    members: number;
    events: number;
    campaigns: number;
  };
}

function StatsBar({ stats }: StatsBarProps) {
  const items = [
    { label: "สมาชิกทั้งหมด", value: stats.members, suffix: "คน", icon: "👥" },
    { label: "กิจกรรมปีนี้",   value: stats.events,  suffix: "งาน", icon: "📅" },
    { label: "แคมเปญบริจาค",  value: stats.campaigns,suffix: "แคมเปญ", icon: "❤️" },
  ];
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "repeat(3,1fr)",
      borderBottom: "1px solid #F1F0EB",
      background: "white",
    }}>
      {items.map((item, i) => (
        <div key={i} style={{
          padding: "20px 16px", textAlign: "center",
          borderRight: i < 2 ? "1px solid #F1F0EB" : "none",
        }}>
          <div style={{ fontSize: 20, marginBottom: 4 }}>{item.icon}</div>
          <div style={{
            fontSize: 26, fontWeight: 700, color: "#1C1917",
            fontFamily: "'Noto Serif Thai', serif",
          }}>{item.value.toLocaleString("th-TH")}</div>
          <div style={{ fontSize: 12, color: "#78716C", marginTop: 2 }}>
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}

interface SectionHeaderProps {
  title: string;
  href?: string;
}

function SectionHeader({ title, href }: SectionHeaderProps) {
  return (
    <div style={{
      display: "flex", justifyContent: "space-between",
      alignItems: "center", marginBottom: 16,
    }}>
      <h2 style={{
        fontSize: 16, fontWeight: 600, color: "#1C1917",
        fontFamily: "'Noto Serif Thai', serif",
      }}>{title}</h2>
      {href && (
        <a href={href} style={{
          fontSize: 13, color: "#2563EB", textDecoration: "none",
          fontWeight: 500,
        }}>ดูทั้งหมด →</a>
      )}
    </div>
  );
}

interface EventCardProps {
  event: {
    id: number;
    title: string;
    event_date: string;
    location: string;
    registrations: number;
    emoji: string;
    color: string;
    accent: string;
  };
}

function EventCard({ event}: EventCardProps) {
  return (
    <div style={{
      border: "1px solid #F1F0EB", borderRadius: 12,
      overflow: "hidden", background: "white",
      transition: "box-shadow 0.2s, transform 0.2s",
      cursor: "pointer",
    }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div style={{
        height: 80, background: event.color,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 36,
      }}>{event.emoji}</div>
      <div style={{ padding: "12px 14px" }}>
        <div style={{
          fontSize: 13, fontWeight: 600, color: "#1C1917",
          marginBottom: 6, lineHeight: 1.4,
        }}>{event.title}</div>
        <div style={{ fontSize: 12, color: "#78716C", marginBottom: 3 }}>
          📅 {formatDate(event.event_date)}
        </div>
        <div style={{ fontSize: 12, color: "#78716C", marginBottom: 8 }}>
          📍 {event.location}
        </div>
        <div style={{
          display: "inline-block",
          background: event.color,
          color: event.accent,
          fontSize: 11, fontWeight: 500,
          padding: "3px 8px", borderRadius: 6,
        }}>ลงทะเบียนแล้ว {event.registrations} คน</div>
      </div>
    </div>
  );
}

interface MemberData {
  id: number;
  full_name: string;
  faculty_dept: string;
  initials: string;
  color: string;
}

function MemberCard({ member }: { member: MemberData }) {
  return (
    <div style={{
      border: "1px solid #F1F0EB", borderRadius: 12,
      padding: "16px 12px", textAlign: "center",
      background: "white",
      transition: "box-shadow 0.2s, transform 0.2s",
      cursor: "pointer",
    }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div style={{
        width: 44, height: 44, borderRadius: "50%",
        background: member.color,
        display: "flex", alignItems: "center", justifyContent: "center",
        margin: "0 auto 8px",
        fontSize: 14, fontWeight: 600, color: "#1C1917",
      }}>{member.initials}</div>
      <div style={{
        fontSize: 12, fontWeight: 600, color: "#1C1917",
        lineHeight: 1.3, marginBottom: 4,
      }}>{member.full_name}</div>
      <div style={{ fontSize: 11, color: "#78716C" }}>
        {member.faculty_dept}
      </div>
    </div>
  );
}
interface Campaign {
  color: string;
  icon: string;
  title: string;
  description: string;
  pct: number;
  bar: string;
  total: number;
  donors: number;
}

interface CampaignCardProps {
  campaign: Campaign;
}


function CampaignCard({ campaign }: CampaignCardProps) {
  return (
    <div style={{
      border: "1px solid #F1F0EB", borderRadius: 12,
      padding: "16px", background: "white",
      transition: "box-shadow 0.2s",
    }}
      onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)"}
      onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = "none"}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 8,
          background: campaign.color,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, flexShrink: 0,
        }}>{campaign.icon}</div>
        <div>
          <div style={{
            fontSize: 13, fontWeight: 600, color: "#1C1917", marginBottom: 2,
          }}>{campaign.title}</div>
          <div style={{ fontSize: 12, color: "#78716C", lineHeight: 1.4 }}>
            {campaign.description}
          </div>
        </div>
      </div>
      <div style={{
        height: 4, background: "#F5F4F2", borderRadius: 2, marginBottom: 8,
      }}>
        <div style={{
          height: 4, width: `${campaign.pct}%`,
          background: campaign.bar, borderRadius: 2,
          transition: "width 0.6s ease",
        }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ fontSize: 11, color: "#78716C" }}>
          ยอดรวม <span style={{ fontWeight: 600, color: "#1C1917" }}>
            {formatBaht(campaign.total)}
          </span>
        </div>
        <div style={{ fontSize: 11, color: "#78716C" }}>
          <span style={{ fontWeight: 600, color: "#1C1917" }}>{campaign.donors}</span> คน
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid #F1F0EB",
      background: "white", marginTop: 48,
    }}>
      <div style={{
        maxWidth: 1024, margin: "0 auto",
        padding: "20px 24px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontSize: 12, color: "#A8A29E" }}>
          © 2568 วิศวะจุฬา รุ่น 2521
        </span>
        <div style={{ display: "flex", gap: 20 }}>
          {["ติดต่อผู้ดูแล", "นโยบายความเป็นส่วนตัว"].map(label => (
            <a key={label} href="#" style={{
              fontSize: 12, color: "#A8A29E", textDecoration: "none",
              transition: "color 0.2s",
            }}
              onMouseEnter={e => (e.target as HTMLElement).style.color = "#57534E"}
              onMouseLeave={e => (e.target as HTMLElement).style.color = "#A8A29E"}
            >{label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================
export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{
      fontFamily: "'Noto Sans Thai', 'Sarabun', sans-serif",
      background: "#FAFAF9", minHeight: "100vh",
      color: "#1C1917",
    }}>
      <Navbar scrolled={scrolled} />
      <Hero />
      <StatsBar stats={MOCK_STATS} />

      {/* Main Content */}
      <div style={{ maxWidth: 1024, margin: "0 auto", padding: "40px 24px 0" }}>

        {/* Events */}
        <section style={{ marginBottom: 40 }}>
          <SectionHeader title="📅 กิจกรรมที่กำลังจะมาถึง" href="/events" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
            {MOCK_EVENTS.map(e => <EventCard key={e.id} event={e} />)}
          </div>
        </section>

        {/* Members */}
        <section style={{ marginBottom: 40 }}>
          <SectionHeader title="👥 ทำเนียบสมาชิก" href="/members" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
            {MOCK_MEMBERS.map(m => <MemberCard key={m.id} member={m} />)}
          </div>
        </section>

        {/* Donations */}
        <section style={{ marginBottom: 40 }}>
          <SectionHeader title="❤️ แคมเปญบริจาค" href="/donations" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
            {MOCK_CAMPAIGNS.map(c => <CampaignCard key={c.id} campaign={c} />)}
          </div>
        </section>

        {/* Gallery preview */}
        <section style={{ marginBottom: 40 }}>
          <SectionHeader title="🖼️ ภาพกิจกรรมล่าสุด" href="/gallery" />
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8,
          }}>
            {[...Array(3)].map((_, i) => (
              <div key={i} style={{
                aspectRatio: "1", borderRadius: 10,
                background: ["#E0E7FF", "#D1FAE5", "#FEF3C7"][i],
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 28, border: "1px solid #F1F0EB",
              }}>🖼️</div>
            ))}
            <div style={{
              aspectRatio: "1", borderRadius: 10,
              background: "#EFF6FF", border: "1px dashed #BFDBFE",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              gap: 4, cursor: "pointer",
            }}>
              <span style={{ fontSize: 20 }}>➕</span>
              <span style={{ fontSize: 11, color: "#3B82F6", fontWeight: 500 }}>ดูเพิ่มเติม</span>
            </div>
          </div>
        </section>

      </div>

      {/* <Footer /> */}
    </div>
  );
}
