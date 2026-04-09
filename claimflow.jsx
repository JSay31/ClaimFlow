import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer } from "recharts";

const T = {
  navy: "#0F1F3D", navyMid: "#1A2B4A", blue: "#2563EB", blueMid: "#1D4ED8",
  blueLight: "#EFF6FF", bluePale: "#DBEAFE",
  bg: "#F4F6FA", white: "#FFFFFF", border: "#E2E8F0", borderHover: "#CBD5E1",
  text: "#0F172A", textSec: "#475569", textTer: "#94A3B8",
  success: "#059669", successBg: "#ECFDF5", successBorder: "#A7F3D0",
  warning: "#D97706", warningBg: "#FFFBEB", warningBorder: "#FCD34D",
  danger: "#DC2626", dangerBg: "#FEF2F2", dangerBorder: "#FCA5A5",
  purple: "#7C3AED", purpleBg: "#F5F3FF",
  slateLight: "#F8FAFC", slateMid: "#F1F5F9",
};

const CLAIMS = [
  {
    id: "CLM-2025-0847", priority: "high", status: "Open", daysOld: 15,
    assignee: "Maria Chen", amount: 1850,
    patient: { name: "Sarah Martinez", dob: "03/12/1985", id: "P-10234", phone: "(925) 555-0147", address: "412 Oak Street, Danville, CA 94526", insurance: "Aetna", memberId: "AET-8823741", groupNumber: "GRP-447821" },
    payer: "Aetna", dateOfService: "Nov 14, 2024", dateSubmitted: "Nov 20, 2024", dateDenied: "Dec 1, 2024",
    denialCode: "CO-4", denialReason: "Service is not covered.",
    denialDetail: "Aetna considers the submitted procedure a non-covered benefit under the patient's current plan. Prior authorization was not obtained for the Holter Monitor study.",
    procedures: [{ code: "99213", description: "Office Visit, Est. Patient, Level 3", amount: 150, units: 1 }, { code: "93000", description: "Routine ECG w/ Interpretation", amount: 120, units: 1 }, { code: "93224", description: "Holter Monitor, Up to 48 Hours", amount: 1580, units: 1 }],
    icd10: ["R00.0 – Tachycardia, unspecified", "Z82.49 – Family history of ischemic heart disease"],
    notes: "Patient has documented cardiac history. ECG ordered by cardiologist. Holter medically necessary per clinical notes.",
  },
  {
    id: "CLM-2025-0821", priority: "high", status: "In Dispute", daysOld: 27,
    assignee: "James Park", amount: 4200,
    patient: { name: "Robert Thompson", dob: "08/24/1962", id: "P-09812", phone: "(925) 555-0233", address: "88 Maple Ave, Walnut Creek, CA 94595", insurance: "UnitedHealthcare", memberId: "UHC-3341982", groupNumber: "GRP-112045" },
    payer: "UnitedHealthcare", dateOfService: "Oct 29, 2024", dateSubmitted: "Nov 4, 2024", dateDenied: "Nov 19, 2024",
    denialCode: "CO-97", denialReason: "Payment is included in allowance for another service.",
    denialDetail: "The submitted procedure code 27370 was bundled with the primary procedure 27447 per CCI edit guidelines. Separate payment is not allowed.",
    procedures: [{ code: "27447", description: "Total Knee Arthroplasty", amount: 3800, units: 1 }, { code: "27370", description: "Injection of Knee Joint", amount: 400, units: 1 }],
    icd10: ["M17.11 – Primary osteoarthritis, right knee"],
    notes: "CCI bundling applied incorrectly. 27370 performed at a separate anatomical site and is separately billable.",
  },
  {
    id: "CLM-2025-0798", priority: "medium", status: "Open", daysOld: 44,
    assignee: "Maria Chen", amount: 650,
    patient: { name: "Linda Patterson", dob: "11/30/1978", id: "P-08443", phone: "(925) 555-0389", address: "201 Pine Road, Pleasanton, CA 94566", insurance: "BlueCross BlueShield", memberId: "BCBS-6671234", groupNumber: "GRP-889012" },
    payer: "BlueCross BlueShield", dateOfService: "Oct 12, 2024", dateSubmitted: "Oct 18, 2024", dateDenied: "Nov 2, 2024",
    denialCode: "CO-11", denialReason: "Diagnosis is inconsistent with the procedure.",
    denialDetail: "Submitted diagnosis code does not support medical necessity for the billed psychotherapy sessions. Additional documentation required.",
    procedures: [{ code: "90837", description: "Psychotherapy, 60 Minutes", amount: 350, units: 1 }, { code: "90853", description: "Group Psychotherapy", amount: 300, units: 1 }],
    icd10: ["F32.1 – Major depressive disorder, single, moderate"],
    notes: "BCBS requires GAF score documentation. Therapist notes need to reflect severity. Obtain complete clinical notes.",
  },
  {
    id: "CLM-2025-0773", priority: "low", status: "Won", daysOld: 60,
    assignee: "James Park", amount: 320,
    patient: { name: "David Kim", dob: "07/15/1990", id: "P-07891", phone: "(925) 555-0412", address: "55 Birch Lane, Dublin, CA 94568", insurance: "Cigna", memberId: "CGN-9924561", groupNumber: "GRP-334901" },
    payer: "Cigna", dateOfService: "Sep 22, 2024", dateSubmitted: "Sep 28, 2024", dateDenied: "Oct 15, 2024",
    denialCode: "CO-16", denialReason: "Claim lacks information needed for adjudication.",
    denialDetail: "Missing NPI number for referring provider. Incomplete claim submission.",
    procedures: [{ code: "99395", description: "Preventive Visit, Age 18-39", amount: 250, units: 1 }, { code: "G0101", description: "Cervical/Vaginal Cancer Screening", amount: 70, units: 1 }],
    icd10: ["Z00.00 – Encounter for general adult medical examination"],
    notes: "Resolved: Referring NPI added and resubmitted Oct 22. Payment received Nov 5.",
  },
  {
    id: "CLM-2025-0744", priority: "high", status: "Escalated", daysOld: 75,
    assignee: "Maria Chen", amount: 18500,
    patient: { name: "Elena Vasquez", dob: "12/28/1990", id: "P-07122", phone: "(925) 555-0501", address: "920 Cedar Court, San Ramon, CA 94583", insurance: "UnitedHealthcare", memberId: "UHC-5572910", groupNumber: "GRP-770234" },
    payer: "UnitedHealthcare", dateOfService: "Oct 31, 2024", dateSubmitted: "Nov 6, 2024", dateDenied: "Nov 20, 2024",
    denialCode: "CO-167", denialReason: "This diagnosis is not covered.",
    denialDetail: "UnitedHealthcare denied medical necessity for Total Knee Arthroplasty. Diagnosis codes do not meet plan criteria for surgical intervention. Conservative treatment alternatives not sufficiently documented prior to surgical referral.",
    procedures: [{ code: "27447", description: "Total Knee Arthroplasty", amount: 18500, units: 1 }],
    icd10: ["M17.11 – Primary osteoarthritis, right knee", "Z96.641 – Presence of right artificial knee joint"],
    notes: "UHC denied medical necessity. Surgeon has 15 years of documentation on patient. First appeal denied Nov 25. Peer-to-peer completed Nov 30. Escalated to external independent review. 7 days remaining on appeal window.",
  },
  {
    id: "CLM-2025-0719", priority: "medium", status: "Lost", daysOld: 91,
    assignee: "James Park", amount: 980,
    patient: { name: "Marcus Johnson", dob: "12/20/1972", id: "P-06834", phone: "(925) 555-0622", address: "341 Elm Drive, Concord, CA 94520", insurance: "Aetna", memberId: "AET-7712094", groupNumber: "GRP-447821" },
    payer: "Aetna", dateOfService: "Aug 19, 2024", dateSubmitted: "Aug 25, 2024", dateDenied: "Sep 9, 2024",
    denialCode: "PR-96", denialReason: "Non-covered charges; patient responsibility.",
    denialDetail: "Patient plan excludes specialist consultation services of this type. Confirmed non-covered benefit.",
    procedures: [{ code: "99244", description: "Office Consultation, Mod. Complexity", amount: 980, units: 1 }],
    icd10: ["K57.30 – Diverticulosis of large intestine, NOS"],
    notes: "Confirmed non-covered. Patient informed of financial responsibility. Account closed.",
  },
];

const PAYER_DATA = [
  { name: "Aetna", amount: 2830, color: "#2563EB" },
  { name: "UHC", amount: 4200, color: "#7C3AED" },
  { name: "BCBS", amount: 650, color: "#0891B2" },
  { name: "Cigna", amount: 320, color: "#059669" },
  { name: "Humana", amount: 2890, color: "#EA580C" },
];

// ─── UI ATOMS ──────────────────────────────────────────────────────────────────

const STATUS_MAP = {
  Open:       { bg: "#FFFBEB", text: "#92400E", dot: "#F59E0B" },
  "In Dispute": { bg: "#EFF6FF", text: "#1E40AF", dot: "#3B82F6" },
  Won:        { bg: "#ECFDF5", text: "#065F46", dot: "#10B981" },
  Lost:       { bg: "#F1F5F9", text: "#475569", dot: "#94A3B8" },
  Escalated:  { bg: "#FEF2F2", text: "#991B1B", dot: "#EF4444" },
};

const Badge = ({ status }) => {
  const s = STATUS_MAP[status] || STATUS_MAP.Open;
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:5, background:s.bg, color:s.text, padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:600, whiteSpace:"nowrap" }}>
      <span style={{ width:6, height:6, borderRadius:"50%", background:s.dot, flexShrink:0 }} />
      {status}
    </span>
  );
};

const PriBadge = ({ p }) => {
  const map = { high:["#FEF2F2","#991B1B"], medium:["#FFFBEB","#92400E"], low:["#F0FDF4","#166534"] };
  const [bg, tc] = map[p] || map.low;
  return <span style={{ background:bg, color:tc, padding:"2px 8px", borderRadius:4, fontSize:10, fontWeight:800, textTransform:"uppercase", letterSpacing:"0.07em" }}>{p}</span>;
};

const Card = ({ children, style = {} }) => (
  <div style={{ background:T.white, borderRadius:12, border:`1px solid ${T.border}`, overflow:"hidden", ...style }}>{children}</div>
);

const CardHead = ({ title, action }) => (
  <div style={{ padding:"14px 20px", borderBottom:`1px solid ${T.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
    <span style={{ fontSize:13, fontWeight:700, color:T.text }}>{title}</span>
    {action}
  </div>
);

const InfoRow = ({ label, value }) => (
  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", padding:"8px 0", borderBottom:`1px solid ${T.slateMid}`, fontSize:13, gap:16 }}>
    <span style={{ color:T.textSec, flexShrink:0 }}>{label}</span>
    <span style={{ color:T.text, fontWeight:500, textAlign:"right" }}>{value}</span>
  </div>
);

const Btn = ({ children, onClick, variant="primary", small }) => {
  const styles = {
    primary: { bg:T.blue, text:"#fff", border:`1px solid ${T.blueMid}` },
    ghost:   { bg:"transparent", text:T.textSec, border:`1px solid ${T.border}` },
    light:   { bg:T.blueLight, text:T.blue, border:`1px solid ${T.bluePale}` },
    success: { bg:T.successBg, text:T.success, border:`1px solid ${T.successBorder}` },
  };
  const s = styles[variant];
  return (
    <button onClick={onClick} style={{ background:s.bg, color:s.text, border:s.border, padding:small?"5px 12px":"9px 18px", borderRadius:8, fontSize:small?11:13, fontWeight:600, cursor:"pointer", display:"inline-flex", alignItems:"center", gap:5, whiteSpace:"nowrap" }}>
      {children}
    </button>
  );
};

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id:"dashboard", label:"Dashboard", icon:"M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { id:"claims",    label:"Claims Queue", icon:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" },
  { id:"analytics", label:"Analytics", icon:"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
  { id:"templates", label:"Letter Templates", icon:"M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" },
  { id:"settings",  label:"Settings", icon:"M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" },
];

const Icon = ({ path, size=18, color="currentColor" }) => (
  <svg width={size} height={size} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    {path.split(" M").map((seg, i) => <path key={i} d={(i===0?"":" M")+seg} />)}
  </svg>
);

const Sidebar = ({ active, onNav }) => {
  const activeClaims = CLAIMS.filter(c => ["Open","In Dispute","Escalated"].includes(c.status));
  return (
    <aside style={{ width:232, background:T.navy, display:"flex", flexDirection:"column", position:"sticky", top:0, height:"100vh", flexShrink:0, zIndex:10 }}>
      <div style={{ padding:"22px 18px 18px", borderBottom:"1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:32, height:32, borderRadius:8, background:T.blue, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, color:"#fff", fontWeight:800, flexShrink:0 }}>Cf</div>
          <div><div style={{ color:"#fff", fontSize:14, fontWeight:700, lineHeight:1.2 }}>ClaimFlow</div><div style={{ color:"rgba(255,255,255,0.38)", fontSize:10, letterSpacing:"0.04em" }}>DENIAL MANAGEMENT</div></div>
        </div>
      </div>
      <div style={{ padding:"12px 14px 10px", borderBottom:"1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ color:"rgba(255,255,255,0.35)", fontSize:9, fontWeight:700, letterSpacing:"0.1em", marginBottom:6 }}>PRACTICE</div>
        <div style={{ color:"rgba(255,255,255,0.82)", fontSize:12, fontWeight:600 }}>Valley Medical Group</div>
        <div style={{ color:"rgba(255,255,255,0.38)", fontSize:10, marginTop:1 }}>TIN: 94-1234567</div>
      </div>
      <nav style={{ flex:1, padding:"10px 10px" }}>
        {NAV_ITEMS.map(item => {
          const isActive = active === item.id;
          return (
            <button key={item.id} onClick={() => onNav(item.id)} style={{ display:"flex", alignItems:"center", gap:9, width:"100%", padding:"8px 10px", borderRadius:7, border:"none", background:isActive?"rgba(37,99,235,0.22)":"transparent", color:isActive?"#93C5FD":"rgba(255,255,255,0.48)", fontSize:12, fontWeight:isActive?600:400, cursor:"pointer", textAlign:"left", marginBottom:1, transition:"all 0.12s" }}>
              <Icon path={item.icon} size={15} color={isActive?"#93C5FD":"rgba(255,255,255,0.45)"} />
              {item.label}
              {item.id==="claims" && activeClaims.length > 0 && (
                <span style={{ marginLeft:"auto", background:"#EF4444", color:"#fff", borderRadius:10, padding:"1px 6px", fontSize:9, fontWeight:800 }}>{activeClaims.length}</span>
              )}
            </button>
          );
        })}
      </nav>
      <div style={{ padding:"14px 16px", borderTop:"1px solid rgba(255,255,255,0.07)", display:"flex", alignItems:"center", gap:9 }}>
        <div style={{ width:30, height:30, borderRadius:"50%", background:"#2563EB", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, color:"#fff", fontWeight:700, flexShrink:0 }}>MC</div>
        <div><div style={{ color:"rgba(255,255,255,0.82)", fontSize:12, fontWeight:500 }}>Maria Chen</div><div style={{ color:"rgba(255,255,255,0.38)", fontSize:10 }}>Billing Manager</div></div>
      </div>
    </aside>
  );
};

// ─── DASHBOARD ────────────────────────────────────────────────────────────────

const KPICard = ({ label, value, sub, trend, accent }) => (
  <div style={{ background:T.white, borderRadius:12, padding:"18px 20px", border:`1px solid ${T.border}`, position:"relative", overflow:"hidden" }}>
    <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:accent, borderRadius:"12px 12px 0 0" }} />
    <div style={{ color:T.textSec, fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:7 }}>{label}</div>
    <div style={{ color:T.text, fontSize:26, fontWeight:800, lineHeight:1.1, marginBottom:3 }}>{value}</div>
    <div style={{ color:T.textTer, fontSize:11 }}>{sub}</div>
    {trend != null && (
      <div style={{ marginTop:5, fontSize:11, fontWeight:600, color:trend<0?T.success:T.danger }}>
        {trend<0?"▼":"▲"} {Math.abs(trend)}% vs last month
      </div>
    )}
  </div>
);

const Dashboard = ({ claims, onSelectClaim }) => {
  const active = claims.filter(c => ["Open","In Dispute","Escalated"].includes(c.status));
  const won = claims.filter(c => c.status==="Won");
  const highPri = claims.filter(c => c.priority==="high");
  const aging = [
    { label:"0–15 days", count:claims.filter(c=>c.daysOld<=15).length, pct:33, color:"#10B981" },
    { label:"16–30 days", count:claims.filter(c=>c.daysOld>15&&c.daysOld<=30).length, pct:17, color:"#3B82F6" },
    { label:"31–60 days", count:claims.filter(c=>c.daysOld>30&&c.daysOld<=60).length, pct:33, color:"#F59E0B" },
    { label:"61+ days",   count:claims.filter(c=>c.daysOld>60).length, pct:17, color:"#EF4444" },
  ];
  return (
    <div style={{ padding:"30px 36px", maxWidth:1180, overflowX:"hidden" }}>
      <div style={{ marginBottom:26 }}>
        <h1 style={{ fontSize:20, fontWeight:800, color:T.text, margin:0 }}>Denial Management Dashboard</h1>
        <p style={{ color:T.textSec, fontSize:13, margin:"3px 0 0" }}>Valley Medical Group · January 2025</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,minmax(0,1fr))", gap:14, marginBottom:24 }}>
        <KPICard label="Active Denials" value={active.length} sub="Requiring action" trend={-12} accent="#EF4444" />
        <KPICard label="Amount at Risk" value={`$${active.reduce((s,c)=>s+c.amount,0).toLocaleString()}`} sub="Pending recovery" accent="#F59E0B" />
        <KPICard label="Recovery Rate" value={`${Math.round(won.length/claims.length*100)}%`} sub="Disputes won" trend={-8} accent="#10B981" />
        <KPICard label="Avg Resolution" value="18 days" sub="Time to close" trend={5} accent="#3B82F6" />
      </div>
      <Card style={{ marginBottom:24 }}>
        <CardHead title="High Priority Denials" action={<button onClick={()=>{}} style={{ background:"none", border:"none", color:T.blue, fontSize:12, fontWeight:600, cursor:"pointer" }}>View all →</button>} />
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead><tr style={{ background:T.slateLight }}>
            {["Patient","Payer","Denial Code","Amount","Age","Status",""].map(h=>(
              <th key={h} style={{ padding:"9px 16px", textAlign:"left", fontSize:10, fontWeight:700, color:T.textSec, textTransform:"uppercase", letterSpacing:"0.07em", whiteSpace:"nowrap" }}>{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {highPri.map(c=>(
              <tr key={c.id} style={{ borderBottom:`1px solid ${T.border}`, cursor:"pointer" }}
                onMouseEnter={e=>e.currentTarget.style.background=T.slateLight}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                onClick={()=>onSelectClaim(c)}>
                <td style={{ padding:"12px 16px" }}>
                  <div style={{ fontSize:13, fontWeight:600, color:T.text }}>{c.patient.name}</div>
                  <div style={{ fontSize:10, color:T.textTer, fontFamily:"monospace" }}>{c.id}</div>
                </td>
                <td style={{ padding:"12px 16px", fontSize:12, color:T.textSec }}>{c.payer}</td>
                <td style={{ padding:"12px 16px" }}><span style={{ fontFamily:"monospace", fontSize:12, background:T.slateMid, padding:"3px 8px", borderRadius:5, color:T.navy, fontWeight:800 }}>{c.denialCode}</span></td>
                <td style={{ padding:"12px 16px", fontSize:13, fontWeight:700, color:T.text }}>${c.amount.toLocaleString()}</td>
                <td style={{ padding:"12px 16px" }}><span style={{ fontSize:12, fontWeight:600, color:c.daysOld>60?T.danger:c.daysOld>30?T.warning:T.textSec }}>{c.daysOld}d</span></td>
                <td style={{ padding:"12px 16px" }}><Badge status={c.status} /></td>
                <td style={{ padding:"12px 16px" }}><Btn variant="light" small onClick={()=>onSelectClaim(c)}>Review →</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18 }}>
        <Card>
          <CardHead title="Denials by Payer — Amount ($)" />
          <div style={{ padding:"16px 16px 12px" }}>
            <ResponsiveContainer width="100%" height={170}>
              <BarChart data={PAYER_DATA} barSize={28} margin={{ top:0, right:4, bottom:0, left:-10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={T.slateMid} vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize:11, fill:T.textSec }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize:10, fill:T.textTer }} axisLine={false} tickLine={false} tickFormatter={v=>`$${(v/1000).toFixed(1)}k`} />
                <Tooltip formatter={v=>[`$${v.toLocaleString()}`,"Denied"]} contentStyle={{ borderRadius:8, border:`1px solid ${T.border}`, fontSize:12, boxShadow:"0 4px 12px rgba(0,0,0,0.08)" }} />
                <Bar dataKey="amount" radius={[5,5,0,0]}>{PAYER_DATA.map((d,i)=><Cell key={i} fill={d.color} />)}</Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <CardHead title="Denial Age Distribution" />
          <div style={{ padding:"16px 20px" }}>
            {aging.map(b=>(
              <div key={b.label} style={{ marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                  <span style={{ fontSize:12, color:T.textSec }}>{b.label}</span>
                  <span style={{ fontSize:12, fontWeight:700, color:T.text }}>{b.count} claims</span>
                </div>
                <div style={{ height:7, background:T.slateMid, borderRadius:4, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${b.pct}%`, background:b.color, borderRadius:4, transition:"width 0.6s ease" }} />
                </div>
              </div>
            ))}
            <div style={{ marginTop:16, padding:"10px 12px", background:T.dangerBg, borderRadius:8, border:`1px solid ${T.dangerBorder}`, fontSize:12, color:T.danger }}>
              ⚠ {claims.filter(c=>c.daysOld>60).length} claims past 60 days — appeal deadlines at risk
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

// ─── CLAIMS QUEUE ─────────────────────────────────────────────────────────────

const ClaimsQueue = ({ claims, onSelectClaim }) => {
  const [search, setSearch] = useState("");
  const [fStatus, setFStatus] = useState("All");
  const [fPayer, setFPayer] = useState("All");
  const filtered = claims.filter(c => {
    const q = search.toLowerCase();
    return (c.patient.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q))
      && (fStatus==="All" || c.status===fStatus)
      && (fPayer==="All" || c.payer===fPayer);
  });
  const selStyle = { padding:"8px 12px", borderRadius:8, border:`1px solid ${T.border}`, fontSize:12, color:T.text, outline:"none", background:T.white, cursor:"pointer" };
  return (
    <div style={{ padding:"30px 36px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:22 }}>
        <div>
          <h1 style={{ fontSize:20, fontWeight:800, color:T.text, margin:0 }}>Claims Queue</h1>
          <p style={{ color:T.textSec, fontSize:13, margin:"3px 0 0" }}>{filtered.length} claims · ${filtered.reduce((s,c)=>s+c.amount,0).toLocaleString()} total at risk</p>
        </div>
        <Btn>+ New Dispute</Btn>
      </div>
      <div style={{ display:"flex", gap:10, marginBottom:18, flexWrap:"wrap" }}>
        <input placeholder="Search patient or claim ID…" value={search} onChange={e=>setSearch(e.target.value)} style={{ flex:"1 1 200px", padding:"8px 12px", borderRadius:8, border:`1px solid ${T.border}`, fontSize:12, outline:"none", color:T.text, minWidth:180 }} />
        <select value={fStatus} onChange={e=>setFStatus(e.target.value)} style={selStyle}>
          {["All","Open","In Dispute","Won","Lost","Escalated"].map(s=><option key={s}>{s}</option>)}
        </select>
        <select value={fPayer} onChange={e=>setFPayer(e.target.value)} style={selStyle}>
          {["All","Aetna","BlueCross BlueShield","UnitedHealthcare","Cigna","Humana"].map(p=><option key={p}>{p}</option>)}
        </select>
      </div>
      <Card>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead><tr style={{ background:T.slateLight }}>
              {["Claim ID","Patient","Payer","Code","Reason","Amount","Age","Priority","Status",""].map(h=>(
                <th key={h} style={{ padding:"9px 14px", textAlign:"left", fontSize:10, fontWeight:700, color:T.textSec, textTransform:"uppercase", letterSpacing:"0.07em", whiteSpace:"nowrap" }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {filtered.map(c=>(
                <tr key={c.id} style={{ borderBottom:`1px solid ${T.border}`, cursor:"pointer" }}
                  onMouseEnter={e=>e.currentTarget.style.background=T.slateLight}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                  onClick={()=>onSelectClaim(c)}>
                  <td style={{ padding:"11px 14px" }}><span style={{ fontFamily:"monospace", fontSize:11, fontWeight:700, color:T.navy }}>{c.id}</span></td>
                  <td style={{ padding:"11px 14px" }}>
                    <div style={{ fontSize:13, fontWeight:600, color:T.text }}>{c.patient.name}</div>
                    <div style={{ fontSize:10, color:T.textTer }}>DOB: {c.patient.dob}</div>
                  </td>
                  <td style={{ padding:"11px 14px", fontSize:12, color:T.textSec, whiteSpace:"nowrap" }}>{c.payer}</td>
                  <td style={{ padding:"11px 14px" }}><span style={{ fontFamily:"monospace", fontSize:11, background:T.slateMid, padding:"3px 7px", borderRadius:5, color:T.navy, fontWeight:800 }}>{c.denialCode}</span></td>
                  <td style={{ padding:"11px 14px", maxWidth:180 }}><div style={{ fontSize:11, color:T.textSec, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.denialReason}</div></td>
                  <td style={{ padding:"11px 14px", fontSize:13, fontWeight:800, color:T.text, whiteSpace:"nowrap" }}>${c.amount.toLocaleString()}</td>
                  <td style={{ padding:"11px 14px" }}><span style={{ fontSize:12, fontWeight:700, color:c.daysOld>60?T.danger:c.daysOld>30?T.warning:T.textSec }}>{c.daysOld}d</span></td>
                  <td style={{ padding:"11px 14px" }}><PriBadge p={c.priority} /></td>
                  <td style={{ padding:"11px 14px" }}><Badge status={c.status} /></td>
                  <td style={{ padding:"11px 14px" }}><Btn variant="light" small onClick={e=>{e.stopPropagation();onSelectClaim(c);}}>Open →</Btn></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

// ─── CLAIM DETAIL ─────────────────────────────────────────────────────────────

const DOCS = ["Medical Records (notes, labs, imaging)","Prior Authorization Documentation","Letter of Medical Necessity","EOB from Payer","Operative / Procedure Report","Referring Provider Notes","Plan Benefits Summary","Peer-to-Peer Request Form"];

const ClaimDetail = ({ claim, onBack }) => {
  const [tab, setTab] = useState("overview");
  const [docs, setDocs] = useState({});
  const [generating, setGenerating] = useState(false);
  const [letter, setLetter] = useState("");
  const [copied, setCopied] = useState(false);
  const [letterError, setLetterError] = useState("");

  const toggleDoc = d => setDocs(prev => ({ ...prev, [d]: !prev[d] }));
  const checkedCount = Object.values(docs).filter(Boolean).length;
  const daysLeft = 90 - claim.daysOld;

  const generateLetter = async () => {
    setGenerating(true);
    setLetterError("");
    setLetter("");
    setTab("dispute");
    try {
      const prompt = `You are a senior medical billing specialist and appeals expert. Generate a compelling, professional insurance appeal letter for this denied claim.

CLAIM: ${claim.id}
PATIENT: ${claim.patient.name}, DOB: ${claim.patient.dob}
MEMBER ID: ${claim.patient.memberId} | GROUP: ${claim.patient.groupNumber}
PAYER: ${claim.payer}
DATE OF SERVICE: ${claim.dateOfService}
TOTAL DENIED: $${claim.amount.toLocaleString()}
DENIAL CODE: ${claim.denialCode}
DENIAL REASON: ${claim.denialReason}
PAYER EXPLANATION: ${claim.denialDetail}
CPT CODES: ${claim.procedures.map(p=>`${p.code} (${p.description}, $${p.amount})`).join("; ")}
ICD-10: ${claim.icd10.join("; ")}
CLINICAL NOTES: ${claim.notes}

Write a formal first-level appeal letter that:
1. Opens with patient/claim identification details
2. States the specific denial and directly refutes the denial reason with clinical rationale
3. References applicable CMS guidelines, LCD/NCD policies, or AMA guidance where relevant
4. Asserts medical necessity clearly with supporting clinical logic
5. Lists enclosed documentation
6. Demands timely reconsideration per the payer's appeals process
7. Is authoritative, professional, and 3-4 paragraphs

Format as a complete, ready-to-send business letter. Today's date: ${new Date().toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}.`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, messages:[{ role:"user", content:prompt }] }),
      });
      const data = await res.json();
      const text = (data.content||[]).map(b=>b.text||"").join("");
      if (text) setLetter(text);
      else setLetterError("No response received. Please try again.");
    } catch(e) {
      setLetterError("Connection error. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  const copyLetter = () => { navigator.clipboard?.writeText(letter); setCopied(true); setTimeout(()=>setCopied(false),2200); };

  const TABS = [
    { id:"overview", label:"Overview" },
    { id:"patient", label:"Patient & Insurance" },
    { id:"procedures", label:"Procedures & Codes" },
    { id:"dispute", label:"Dispute Builder" },
  ];

  return (
    <div style={{ padding:"28px 36px", maxWidth:980 }}>
      <button onClick={onBack} style={{ background:"none", border:"none", color:T.blue, cursor:"pointer", fontSize:12, fontWeight:600, padding:0, marginBottom:14, display:"flex", alignItems:"center", gap:4 }}>
        ← Back to Claims Queue
      </button>

      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
            <h1 style={{ fontSize:19, fontWeight:800, color:T.text, margin:0 }}>{claim.patient.name}</h1>
            <Badge status={claim.status} /><PriBadge p={claim.priority} />
          </div>
          <div style={{ color:T.textSec, fontSize:12, marginTop:4 }}>
            <span style={{ fontFamily:"monospace", color:T.navy, fontWeight:700 }}>{claim.id}</span>
            {" · "}{claim.payer}{" · Denied "}{claim.dateDenied}
            {" · "}<strong style={{ color:T.danger }}>${claim.amount.toLocaleString()} at risk</strong>
          </div>
        </div>
        <Btn onClick={generateLetter}>✦ Generate Dispute Letter</Btn>
      </div>

      {/* Alert */}
      <div style={{ background:daysLeft<14?T.dangerBg:T.warningBg, border:`1px solid ${daysLeft<14?T.dangerBorder:T.warningBorder}`, borderRadius:8, padding:"9px 14px", marginBottom:18, fontSize:12, color:daysLeft<14?T.danger:T.warning, display:"flex", gap:8, alignItems:"center" }}>
        <span>⚠</span>
        <span>Denial Code <strong>{claim.denialCode}</strong>: {claim.denialReason} — Appeal window closes in approximately <strong>{daysLeft} days</strong>.</span>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", borderBottom:`1px solid ${T.border}`, marginBottom:20 }}>
        {TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ padding:"9px 18px", border:"none", background:"none", color:tab===t.id?T.blue:T.textSec, fontWeight:tab===t.id?700:400, fontSize:13, cursor:"pointer", borderBottom:tab===t.id?`2px solid ${T.blue}`:"2px solid transparent", marginBottom:-1, position:"relative" }}>
            {t.label}
            {t.id==="dispute" && (letter||generating) && <span style={{ position:"absolute", top:6, right:6, width:6, height:6, borderRadius:"50%", background:T.blue }} />}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {tab==="overview" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <Card>
            <CardHead title="Denial Details" />
            <div style={{ padding:"14px 18px" }}>
              <InfoRow label="Denial Code" value={<span style={{ fontFamily:"monospace", fontWeight:800, color:T.navy }}>{claim.denialCode}</span>} />
              <InfoRow label="Reason" value={claim.denialReason} />
              <InfoRow label="Date of Service" value={claim.dateOfService} />
              <InfoRow label="Date Submitted" value={claim.dateSubmitted} />
              <InfoRow label="Date Denied" value={claim.dateDenied} />
              <InfoRow label="Days Outstanding" value={<span style={{ fontWeight:700, color:claim.daysOld>60?T.danger:T.warning }}>{claim.daysOld} days</span>} />
              <InfoRow label="Assignee" value={claim.assignee} />
            </div>
          </Card>
          <Card>
            <CardHead title="Payer Communication" />
            <div style={{ padding:"14px 18px" }}>
              <div style={{ fontSize:12, color:T.textSec, lineHeight:1.7, marginBottom:14 }}>{claim.denialDetail}</div>
              <div style={{ fontSize:10, fontWeight:700, color:T.textTer, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:6 }}>Clinical Notes</div>
              <div style={{ fontSize:12, color:T.textSec, lineHeight:1.7, padding:"10px 12px", background:T.slateMid, borderRadius:7 }}>{claim.notes}</div>
            </div>
          </Card>
          <Card style={{ gridColumn:"1/-1" }}>
            <CardHead title="Claim Timeline" />
            <div style={{ padding:"16px 20px", display:"flex", gap:0 }}>
              {[
                { label:"Service Date", date:claim.dateOfService, color:"#10B981", done:true },
                { label:"Claim Submitted", date:claim.dateSubmitted, color:"#3B82F6", done:true },
                { label:"Denial Received", date:claim.dateDenied, color:"#EF4444", done:true },
                { label:"Appeal Filed", date:"Pending", color:T.textTer, done:false },
                { label:"Resolution", date:"Estimated 18d", color:T.textTer, done:false },
              ].map((step,i,arr)=>(
                <div key={step.label} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", position:"relative" }}>
                  {i<arr.length-1 && <div style={{ position:"absolute", top:9, left:"50%", right:"-50%", height:2, background:step.done?"#CBD5E1":T.slateMid, zIndex:0 }} />}
                  <div style={{ width:20, height:20, borderRadius:"50%", background:step.done?step.color:T.slateMid, border:`3px solid ${step.done?step.color:T.border}`, zIndex:1, marginBottom:6 }} />
                  <div style={{ fontSize:10, fontWeight:700, color:step.done?T.text:T.textTer, textAlign:"center" }}>{step.label}</div>
                  <div style={{ fontSize:10, color:T.textTer, textAlign:"center" }}>{step.date}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* PATIENT */}
      {tab==="patient" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <Card>
            <CardHead title="Patient Demographics" />
            <div style={{ padding:"14px 18px" }}>
              <InfoRow label="Full Name" value={claim.patient.name} />
              <InfoRow label="Date of Birth" value={claim.patient.dob} />
              <InfoRow label="Patient ID" value={claim.patient.id} />
              <InfoRow label="Phone" value={claim.patient.phone} />
              <InfoRow label="Address" value={claim.patient.address} />
            </div>
          </Card>
          <Card>
            <CardHead title="Insurance Information" />
            <div style={{ padding:"14px 18px" }}>
              <InfoRow label="Insurance Plan" value={claim.patient.insurance} />
              <InfoRow label="Member ID" value={<span style={{ fontFamily:"monospace", fontWeight:700 }}>{claim.patient.memberId}</span>} />
              <InfoRow label="Group Number" value={<span style={{ fontFamily:"monospace", fontWeight:700 }}>{claim.patient.groupNumber}</span>} />
              <InfoRow label="Payer Contact" value="800-555-0100" />
              <InfoRow label="Appeals Address" value={`${claim.payer} Appeals Dept`} />
            </div>
          </Card>
        </div>
      )}

      {/* PROCEDURES */}
      {tab==="procedures" && (
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Card>
            <CardHead title="Billed Procedures (CPT Codes)" />
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead><tr style={{ background:T.slateLight }}>
                  {["CPT Code","Description","Units","Amount"].map(h=>(
                    <th key={h} style={{ padding:"8px 16px", textAlign:"left", fontSize:10, fontWeight:700, color:T.textSec, textTransform:"uppercase", letterSpacing:"0.07em" }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {claim.procedures.map((p,i)=>(
                    <tr key={i} style={{ borderBottom:`1px solid ${T.border}` }}>
                      <td style={{ padding:"11px 16px" }}><span style={{ fontFamily:"monospace", fontWeight:800, color:T.navy, fontSize:13, background:T.slateMid, padding:"3px 8px", borderRadius:5 }}>{p.code}</span></td>
                      <td style={{ padding:"11px 16px", fontSize:12, color:T.text }}>{p.description}</td>
                      <td style={{ padding:"11px 16px", fontSize:12, color:T.textSec }}>{p.units}</td>
                      <td style={{ padding:"11px 16px", fontSize:13, fontWeight:700, color:T.text }}>${p.amount.toLocaleString()}</td>
                    </tr>
                  ))}
                  <tr style={{ background:T.slateMid }}>
                    <td colSpan={3} style={{ padding:"10px 16px", fontSize:12, fontWeight:700, textAlign:"right", color:T.text }}>Total Denied</td>
                    <td style={{ padding:"10px 16px", fontSize:14, fontWeight:800, color:T.danger }}>${claim.amount.toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
          <Card>
            <CardHead title="Diagnosis Codes (ICD-10-CM)" />
            <div style={{ padding:"14px 18px" }}>
              {claim.icd10.map((d,i)=>(
                <div key={i} style={{ display:"flex", gap:12, alignItems:"center", padding:"9px 0", borderBottom:i<claim.icd10.length-1?`1px solid ${T.slateMid}`:"none" }}>
                  <span style={{ fontFamily:"monospace", fontWeight:800, color:T.navy, fontSize:12, background:T.slateMid, padding:"3px 8px", borderRadius:5, flexShrink:0 }}>{d.split(" – ")[0]}</span>
                  <span style={{ fontSize:13, color:T.textSec }}>{d.split(" – ")[1]}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* DISPUTE BUILDER */}
      {tab==="dispute" && (
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Card>
            <CardHead title="Documentation Checklist" action={<span style={{ fontSize:11, color:checkedCount===DOCS.length?T.success:T.textTer, fontWeight:600 }}>{checkedCount}/{DOCS.length} ready</span>} />
            <div style={{ padding:"14px 18px" }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:12 }}>
                {DOCS.map(d=>(
                  <label key={d} style={{ display:"flex", alignItems:"center", gap:9, cursor:"pointer", padding:"9px 11px", borderRadius:8, border:`1px solid ${docs[d]?T.successBorder:T.border}`, background:docs[d]?T.successBg:T.white, transition:"all 0.12s" }}>
                    <input type="checkbox" checked={!!docs[d]} onChange={()=>toggleDoc(d)} style={{ accentColor:T.success, width:14, height:14, flexShrink:0 }} />
                    <span style={{ fontSize:12, color:docs[d]?"#065F46":T.text, fontWeight:docs[d]?500:400, lineHeight:1.3 }}>{d}</span>
                  </label>
                ))}
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 14px", background:T.slateMid, borderRadius:8 }}>
                <div style={{ flex:1, height:6, background:T.border, borderRadius:4, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${(checkedCount/DOCS.length)*100}%`, background:checkedCount===DOCS.length?T.success:T.blue, borderRadius:4, transition:"width 0.3s" }} />
                </div>
                <span style={{ fontSize:11, fontWeight:700, color:T.textSec, flexShrink:0 }}>{Math.round((checkedCount/DOCS.length)*100)}%</span>
              </div>
            </div>
          </Card>

          <Card>
            <CardHead title="AI-Generated Dispute Letter"
              action={letter && !generating && <Btn variant="ghost" small onClick={generateLetter}>↻ Regenerate</Btn>} />
            <div style={{ padding:"16px 18px" }}>
              {!letter && !generating && !letterError && (
                <div style={{ textAlign:"center", padding:"32px 16px" }}>
                  <div style={{ fontSize:38, marginBottom:10 }}>✉</div>
                  <div style={{ fontSize:14, fontWeight:600, color:T.text, marginBottom:6 }}>No letter generated yet</div>
                  <div style={{ fontSize:12, color:T.textSec, maxWidth:380, margin:"0 auto 20px" }}>
                    ClaimFlow will analyze this denial and draft a compelling, payer-specific appeal letter ready for submission.
                  </div>
                  <Btn onClick={generateLetter}>✦ Generate Dispute Letter</Btn>
                </div>
              )}
              {generating && (
                <div style={{ textAlign:"center", padding:"32px 16px" }}>
                  <div style={{ display:"flex", justifyContent:"center", gap:6, marginBottom:14 }}>
                    {[0,1,2].map(i=>(
                      <div key={i} style={{ width:8, height:8, borderRadius:"50%", background:T.blue, animation:`bounce 1.2s ease ${i*0.2}s infinite` }} />
                    ))}
                  </div>
                  <div style={{ fontSize:13, fontWeight:600, color:T.text, marginBottom:4 }}>Analyzing claim and generating letter…</div>
                  <div style={{ fontSize:11, color:T.textSec }}>Reviewing denial code {claim.denialCode}, applicable guidelines, and clinical documentation</div>
                </div>
              )}
              {letterError && (
                <div style={{ padding:"14px", background:T.dangerBg, borderRadius:8, color:T.danger, fontSize:13, border:`1px solid ${T.dangerBorder}` }}>{letterError}</div>
              )}
              {letter && !generating && (
                <div>
                  <div style={{ display:"flex", gap:8, marginBottom:12 }}>
                    <Btn variant={copied?"success":"ghost"} small onClick={copyLetter}>{copied?"✓ Copied!":"⧉ Copy Letter"}</Btn>
                    <Btn variant="ghost" small onClick={()=>window.print()}>⎙ Print</Btn>
                    <span style={{ marginLeft:"auto", fontSize:11, color:T.textTer, display:"flex", alignItems:"center" }}>Generated by Claude AI · Review before sending</span>
                  </div>
                  <div style={{ background:T.slateLight, borderRadius:10, padding:"22px 24px", fontSize:12.5, lineHeight:1.85, color:T.text, whiteSpace:"pre-wrap", fontFamily:"Georgia, 'Times New Roman', serif", maxHeight:480, overflowY:"auto", border:`1px solid ${T.border}` }}>
                    {letter}
                  </div>
                  <div style={{ marginTop:10, padding:"8px 12px", background:T.warningBg, borderRadius:6, fontSize:11, color:T.warning, border:`1px solid ${T.warningBorder}` }}>
                    ⚠ Review for accuracy before submission. Verify all clinical facts, dates, and codes against source records.
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      )}
      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}`}</style>
    </div>
  );
};

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState("dashboard");
  const [selected, setSelected] = useState(null);

  const handleNav = v => { setView(v); setSelected(null); };
  const handleSelect = c => { setSelected(c); setView("claims"); };

  return (
    <div style={{ display:"flex", minHeight:"640px", background:T.bg, fontFamily:'-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif', WebkitFontSmoothing:"antialiased" }}>
      <Sidebar active={view} onNav={handleNav} />
      <main style={{ flex:1, overflowY:"auto", overflowX:"hidden" }}>
        {selected
          ? <ClaimDetail claim={selected} onBack={()=>setSelected(null)} />
          : view==="dashboard" ? <Dashboard claims={CLAIMS} onSelectClaim={handleSelect} />
          : view==="claims"    ? <ClaimsQueue claims={CLAIMS} onSelectClaim={handleSelect} />
          : (
            <div style={{ padding:"40px 36px" }}>
              <h2 style={{ fontSize:18, fontWeight:700, color:T.text, textTransform:"capitalize" }}>{view}</h2>
              <p style={{ color:T.textSec, fontSize:13 }}>This module is under construction — coming in the next release.</p>
            </div>
          )
        }
      </main>
    </div>
  );
}
