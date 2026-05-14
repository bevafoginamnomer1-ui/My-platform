import { useState } from "react";

const COLORS = {
  primary: "#1D4ED8",
  primaryLight: "#EFF6FF",
  primaryMid: "#3B82F6",
  success: "#15803D",
  successLight: "#F0FDF4",
  warning: "#B45309",
  warningLight: "#FFFBEB",
  danger: "#B91C1C",
  dangerLight: "#FEF2F2",
  gray50: "#F8FAFC",
  gray100: "#F1F5F9",
  gray200: "#E2E8F0",
  gray400: "#94A3B8",
  gray600: "#475569",
  gray800: "#1E293B",
};

const RESIDENTS = [
  { id: 1, name: "Alisher Karimov", flat: "12A", floor: 3, paid: true, balance: 0 },
  { id: 2, name: "Malika Yusupova", flat: "7B", floor: 2, paid: false, balance: -85000 },
  { id: 3, name: "Bobur Toshmatov", flat: "21C", floor: 5, paid: true, balance: 0 },
  { id: 4, name: "Nilufar Rahimova", flat: "4D", floor: 1, paid: false, balance: -120000 },
  { id: 5, name: "Jahongir Mirzayev", flat: "18A", floor: 4, paid: true, balance: 0 },
  { id: 6, name: "Dilnoza Hasanova", flat: "9C", floor: 2, paid: false, balance: -65000 },
];

const MESSAGES_INIT = [
  { id: 1, from: "Boshqarma", to: "Hammaga", text: "Ertaga (15-may) suv ta'minoti 10:00–14:00 oralig'ida to'xtatiladi. Noqulaylik uchun uzr so'raymiz.", time: "Bugun, 09:15", type: "info" },
  { id: 2, from: "Alisher Karimov", to: "Boshqarma", text: "Lift ishlamayapti, tuzatish mumkinmi?", time: "Kecha, 18:42", type: "request" },
  { id: 3, from: "Boshqarma", to: "Alisher Karimov", text: "Xabaringiz uchun rahmat. Usta bugun kelib ko'rib chiqadi.", time: "Kecha, 19:10", type: "reply" },
  { id: 4, from: "Malika Yusupova", to: "Boshqarma", text: "To'lov amalga oshirdim, kvitansiyani qabul qilasizmi?", time: "13-may, 14:20", type: "request" },
];

const APPLICATIONS_INIT = [
  { id: 1, flat: "12A", name: "Alisher Karimov", subject: "Lift ta'miri", status: "jarayonda", date: "14-may", priority: "yuqori" },
  { id: 2, flat: "7B", name: "Malika Yusupova", subject: "Suv quvuri oqmoqda", status: "kutilmoqda", date: "13-may", priority: "yuqori" },
  { id: 3, flat: "21C", name: "Bobur Toshmatov", subject: "Podъezd chirog'i", status: "bajarildi", date: "11-may", priority: "oddiy" },
  { id: 4, flat: "4D", name: "Nilufar Rahimova", subject: "Devor yorilgan", status: "kutilmoqda", date: "10-may", priority: "o'rta" },
];

const RECEIPTS = [
  { id: 1, flat: "12A", name: "Alisher Karimov", month: "Aprel 2025", amount: 85000, paid: true, date: "02-may" },
  { id: 2, flat: "7B", name: "Malika Yusupova", month: "Aprel 2025", amount: 85000, paid: false, date: "—" },
  { id: 3, flat: "21C", name: "Bobur Toshmatov", month: "Aprel 2025", amount: 95000, paid: true, date: "30-apr" },
  { id: 4, flat: "4D", name: "Nilufar Rahimova", month: "Aprel 2025", amount: 85000, paid: false, date: "—" },
  { id: 5, flat: "18A", name: "Jahongir Mirzayev", month: "Aprel 2025", amount: 90000, paid: true, date: "01-may" },
  { id: 6, flat: "9C", name: "Dilnoza Hasanova", month: "Aprel 2025", amount: 85000, paid: false, date: "—" },
];

const statusColor = (s) => {
  if (s === "bajarildi") return { bg: "#F0FDF4", color: "#15803D", border: "#BBF7D0" };
  if (s === "jarayonda") return { bg: "#EFF6FF", color: "#1D4ED8", border: "#BFDBFE" };
  return { bg: "#FFFBEB", color: "#B45309", border: "#FDE68A" };
};

const priorityColor = (p) => {
  if (p === "yuqori") return { bg: "#FEF2F2", color: "#B91C1C" };
  if (p === "o'rta") return { bg: "#FFFBEB", color: "#B45309" };
  return { bg: "#F1F5F9", color: "#475569" };
};

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [messages, setMessages] = useState(MESSAGES_INIT);
  const [applications, setApplications] = useState(APPLICATIONS_INIT);
  const [newMsg, setNewMsg] = useState("");
  const [newAppSubject, setNewAppSubject] = useState("");
  const [newAppFlat, setNewAppFlat] = useState("");
  const [newAppName, setNewAppName] = useState("");
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [msgSent, setMsgSent] = useState(false);
  const [appSent, setAppSent] = useState(false);

  const totalPaid = RECEIPTS.filter(r => r.paid).reduce((a, r) => a + r.amount, 0);
  const totalUnpaid = RECEIPTS.filter(r => !r.paid).reduce((a, r) => a + r.amount, 0);
  const paidCount = RECEIPTS.filter(r => r.paid).length;
  const unpaidCount = RECEIPTS.filter(r => !r.paid).length;

  const sendMessage = () => {
    if (!newMsg.trim()) return;
    setMessages([{
      id: Date.now(),
      from: "Siz",
      to: "Boshqarma",
      text: newMsg,
      time: "Hozir",
      type: "request"
    }, ...messages]);
    setNewMsg("");
    setMsgSent(true);
    setTimeout(() => setMsgSent(false), 3000);
  };

  const submitApp = () => {
    if (!newAppSubject.trim() || !newAppFlat.trim()) return;
    setApplications([{
      id: Date.now(),
      flat: newAppFlat,
      name: newAppName || "Noma'lum",
      subject: newAppSubject,
      status: "kutilmoqda",
      date: "14-may",
      priority: "oddiy"
    }, ...applications]);
    setNewAppSubject("");
    setNewAppFlat("");
    setNewAppName("");
    setAppSent(true);
    setTimeout(() => setAppSent(false), 3000);
  };

  const navItems = [
    { id: "dashboard", label: "Bosh sahifa", icon: "🏠" },
    { id: "messages", label: "Xabarlar", icon: "💬" },
    { id: "payments", label: "To'lovlar", icon: "💳" },
    { id: "applications", label: "Arizalar", icon: "📋" },
    { id: "residents", label: "Aholisi", icon: "👥" },
  ];

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#F8FAFC", minHeight: "100vh", color: COLORS.gray800 }}>
      {/* Header */}
      <div style={{ background: COLORS.primary, padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 56 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>🏢</span>
          <div>
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 15, lineHeight: 1 }}>Navruz Apartament</div>
            <div style={{ color: "#93C5FD", fontSize: 11 }}>Uy-joy boshqaruv tizimi</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#3B82F6", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 600 }}>BQ</div>
          <span style={{ color: "#E0F2FE", fontSize: 13 }}>Boshqaruvchi</span>
        </div>
      </div>

      <div style={{ display: "flex", minHeight: "calc(100vh - 56px)" }}>
        {/* Sidebar */}
        <div style={{ width: 200, background: "#fff", borderRight: `1px solid ${COLORS.gray200}`, padding: "16px 0", flexShrink: 0 }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setTab(item.id)} style={{
              display: "flex", alignItems: "center", gap: 10, width: "100%",
              padding: "10px 20px", border: "none", cursor: "pointer", fontSize: 14,
              background: tab === item.id ? COLORS.primaryLight : "transparent",
              color: tab === item.id ? COLORS.primary : COLORS.gray600,
              fontWeight: tab === item.id ? 600 : 400,
              borderLeft: tab === item.id ? `3px solid ${COLORS.primary}` : "3px solid transparent",
              textAlign: "left"
            }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
          <div style={{ margin: "16px 20px 0", padding: "12px", background: COLORS.gray50, borderRadius: 8, border: `1px solid ${COLORS.gray200}` }}>
            <div style={{ fontSize: 11, color: COLORS.gray400, marginBottom: 4 }}>Bino</div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>24 xonadon</div>
            <div style={{ fontSize: 11, color: COLORS.gray400, marginTop: 2 }}>6 qavat</div>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, padding: 24, overflow: "auto" }}>

          {/* DASHBOARD */}
          {tab === "dashboard" && (
            <div>
              <h2 style={{ margin: "0 0 20px", fontSize: 20, fontWeight: 600 }}>Umumiy ko'rinish</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
                {[
                  { label: "Jami xonadonlar", value: "24", icon: "🏠", color: COLORS.primary, bg: COLORS.primaryLight },
                  { label: "To'lagan sakinlar", value: `${paidCount}`, icon: "✅", color: COLORS.success, bg: COLORS.successLight },
                  { label: "Qarzdorlar", value: `${unpaidCount}`, icon: "⚠️", color: COLORS.warning, bg: COLORS.warningLight },
                  { label: "Faol arizalar", value: `${applications.filter(a => a.status !== "bajarildi").length}`, icon: "📋", color: COLORS.danger, bg: COLORS.dangerLight },
                ].map((card, i) => (
                  <div key={i} style={{ background: card.bg, border: `1px solid ${COLORS.gray200}`, borderRadius: 12, padding: "16px 20px" }}>
                    <div style={{ fontSize: 22, marginBottom: 8 }}>{card.icon}</div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: card.color }}>{card.value}</div>
                    <div style={{ fontSize: 12, color: COLORS.gray600, marginTop: 2 }}>{card.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {/* To'lovlar holati */}
                <div style={{ background: "#fff", border: `1px solid ${COLORS.gray200}`, borderRadius: 12, padding: 20 }}>
                  <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600 }}>To'lovlar holati (May 2025)</h3>
                  <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                    <div style={{ flex: 1, background: COLORS.successLight, borderRadius: 8, padding: 12, textAlign: "center" }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.success }}>{(totalPaid / 1000).toFixed(0)}K</div>
                      <div style={{ fontSize: 11, color: COLORS.gray400 }}>To'langan (so'm)</div>
                    </div>
                    <div style={{ flex: 1, background: COLORS.dangerLight, borderRadius: 8, padding: 12, textAlign: "center" }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.danger }}>{(totalUnpaid / 1000).toFixed(0)}K</div>
                      <div style={{ fontSize: 11, color: COLORS.gray400 }}>Qarz (so'm)</div>
                    </div>
                  </div>
                  <div style={{ background: COLORS.gray100, borderRadius: 6, overflow: "hidden", height: 8 }}>
                    <div style={{ height: "100%", background: COLORS.success, width: `${(paidCount / RECEIPTS.length) * 100}%`, borderRadius: 6 }} />
                  </div>
                  <div style={{ fontSize: 12, color: COLORS.gray400, marginTop: 6 }}>{Math.round((paidCount / RECEIPTS.length) * 100)}% xonadonlar to'lagan</div>
                </div>

                {/* So'nggi xabarlar */}
                <div style={{ background: "#fff", border: `1px solid ${COLORS.gray200}`, borderRadius: 12, padding: 20 }}>
                  <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600 }}>So'nggi xabarlar</h3>
                  {messages.slice(0, 3).map(m => (
                    <div key={m.id} style={{ padding: "10px 0", borderBottom: `1px solid ${COLORS.gray100}`, display: "flex", gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: "50%", background: m.type === "info" ? COLORS.primaryLight : COLORS.gray100, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>
                        {m.type === "info" ? "📢" : "💬"}
                      </div>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.gray800 }}>{m.from}</div>
                        <div style={{ fontSize: 12, color: COLORS.gray600, marginTop: 2, lineHeight: 1.4 }}>{m.text.slice(0, 60)}...</div>
                        <div style={{ fontSize: 11, color: COLORS.gray400, marginTop: 3 }}>{m.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* MESSAGES */}
          {tab === "messages" && (
            <div>
              <h2 style={{ margin: "0 0 20px", fontSize: 20, fontWeight: 600 }}>Xabarlar</h2>
              {/* Send box */}
              <div style={{ background: "#fff", border: `1px solid ${COLORS.gray200}`, borderRadius: 12, padding: 20, marginBottom: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Yangi xabar yuborish</div>
                <textarea value={newMsg} onChange={e => setNewMsg(e.target.value)}
                  placeholder="Xabaringizni yozing..."
                  style={{ width: "100%", height: 90, padding: 12, border: `1px solid ${COLORS.gray200}`, borderRadius: 8, fontSize: 14, resize: "none", outline: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
                  {msgSent && <span style={{ fontSize: 13, color: COLORS.success }}>✅ Xabar yuborildi!</span>}
                  {!msgSent && <span />}
                  <button onClick={sendMessage} style={{ background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, padding: "8px 20px", fontSize: 14, cursor: "pointer", fontWeight: 500 }}>
                    Yuborish →
                  </button>
                </div>
              </div>

              {/* Message list */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {messages.map(m => (
                  <div key={m.id} style={{ background: "#fff", border: `1px solid ${COLORS.gray200}`, borderRadius: 12, padding: 16, display: "flex", gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: m.type === "info" ? COLORS.primaryLight : m.type === "reply" ? COLORS.successLight : COLORS.gray100, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                      {m.type === "info" ? "📢" : m.type === "reply" ? "↩️" : "💬"}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <div>
                          <span style={{ fontWeight: 600, fontSize: 14 }}>{m.from}</span>
                          <span style={{ fontSize: 12, color: COLORS.gray400, margin: "0 6px" }}>→</span>
                          <span style={{ fontSize: 13, color: COLORS.gray600 }}>{m.to}</span>
                        </div>
                        <span style={{ fontSize: 12, color: COLORS.gray400 }}>{m.time}</span>
                      </div>
                      <div style={{ fontSize: 14, color: COLORS.gray800, lineHeight: 1.5 }}>{m.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PAYMENTS */}
          {tab === "payments" && (
            <div>
              <h2 style={{ margin: "0 0 20px", fontSize: 20, fontWeight: 600 }}>To'lov kvitansiyalari</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
                <div style={{ background: COLORS.primaryLight, borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 12, color: COLORS.gray600 }}>Jami to'lanadigan</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.primary }}>{((totalPaid + totalUnpaid) / 1000).toFixed(0)}K so'm</div>
                </div>
                <div style={{ background: COLORS.successLight, borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 12, color: COLORS.gray600 }}>To'langan</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.success }}>{(totalPaid / 1000).toFixed(0)}K so'm</div>
                </div>
                <div style={{ background: COLORS.dangerLight, borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 12, color: COLORS.gray600 }}>Qarz</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.danger }}>{(totalUnpaid / 1000).toFixed(0)}K so'm</div>
                </div>
              </div>

              <div style={{ background: "#fff", border: `1px solid ${COLORS.gray200}`, borderRadius: 12, overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: COLORS.gray50 }}>
                      {["Xonadon", "Sakin", "Oy", "Summa", "Holat", "To'lov sanasi", "Amal"].map(h => (
                        <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.gray600, borderBottom: `1px solid ${COLORS.gray200}` }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {RECEIPTS.map(r => (
                      <tr key={r.id} style={{ borderBottom: `1px solid ${COLORS.gray100}` }}>
                        <td style={{ padding: "12px 16px", fontWeight: 600, fontSize: 14 }}>{r.flat}</td>
                        <td style={{ padding: "12px 16px", fontSize: 14 }}>{r.name}</td>
                        <td style={{ padding: "12px 16px", fontSize: 14, color: COLORS.gray600 }}>{r.month}</td>
                        <td style={{ padding: "12px 16px", fontSize: 14, fontWeight: 600 }}>{r.amount.toLocaleString()} so'm</td>
                        <td style={{ padding: "12px 16px" }}>
                          <span style={{
                            background: r.paid ? COLORS.successLight : COLORS.dangerLight,
                            color: r.paid ? COLORS.success : COLORS.danger,
                            padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600
                          }}>{r.paid ? "✓ To'landi" : "✗ Qarz"}</span>
                        </td>
                        <td style={{ padding: "12px 16px", fontSize: 13, color: COLORS.gray600 }}>{r.date}</td>
                        <td style={{ padding: "12px 16px" }}>
                          <button onClick={() => { setSelectedReceipt(r); setShowReceiptModal(true); }} style={{
                            background: COLORS.primaryLight, color: COLORS.primary, border: `1px solid #BFDBFE`,
                            borderRadius: 6, padding: "5px 12px", fontSize: 12, cursor: "pointer", fontWeight: 500
                          }}>📄 Ko'rish</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Receipt Modal */}
              {showReceiptModal && selectedReceipt && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
                  <div style={{ background: "#fff", borderRadius: 16, padding: 32, width: 380, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
                    <div style={{ textAlign: "center", marginBottom: 24 }}>
                      <div style={{ fontSize: 32, marginBottom: 8 }}>🧾</div>
                      <div style={{ fontWeight: 700, fontSize: 18 }}>KVITANSIYA</div>
                      <div style={{ fontSize: 13, color: COLORS.gray400 }}>Navruz Apartament</div>
                    </div>
                    <div style={{ border: `1px dashed ${COLORS.gray200}`, borderRadius: 8, padding: 16, marginBottom: 20 }}>
                      {[
                        ["Xonadon", selectedReceipt.flat],
                        ["Sakin", selectedReceipt.name],
                        ["Davr", selectedReceipt.month],
                        ["Xizmat turi", "Uy-joy xizmati"],
                        ["Jami summa", `${selectedReceipt.amount.toLocaleString()} so'm`],
                        ["Holat", selectedReceipt.paid ? "✅ To'langan" : "❌ To'lanmagan"],
                      ].map(([k, v]) => (
                        <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${COLORS.gray100}`, fontSize: 14 }}>
                          <span style={{ color: COLORS.gray600 }}>{k}</span>
                          <span style={{ fontWeight: 500 }}>{v}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button onClick={() => setShowReceiptModal(false)} style={{ flex: 1, padding: "10px", border: `1px solid ${COLORS.gray200}`, borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 14 }}>Yopish</button>
                      <button style={{ flex: 1, padding: "10px", border: "none", borderRadius: 8, background: COLORS.primary, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 500 }}>⬇ Yuklab olish</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* APPLICATIONS */}
          {tab === "applications" && (
            <div>
              <h2 style={{ margin: "0 0 20px", fontSize: 20, fontWeight: 600 }}>Arizalar</h2>
              {/* New application form */}
              <div style={{ background: "#fff", border: `1px solid ${COLORS.gray200}`, borderRadius: 12, padding: 20, marginBottom: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Yangi ariza yuborish</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                  <input value={newAppFlat} onChange={e => setNewAppFlat(e.target.value)} placeholder="Xonadon raqami (masalan: 12A)" style={{ padding: "10px 12px", border: `1px solid ${COLORS.gray200}`, borderRadius: 8, fontSize: 14, outline: "none", fontFamily: "inherit" }} />
                  <input value={newAppName} onChange={e => setNewAppName(e.target.value)} placeholder="To'liq ismingiz" style={{ padding: "10px 12px", border: `1px solid ${COLORS.gray200}`, borderRadius: 8, fontSize: 14, outline: "none", fontFamily: "inherit" }} />
                </div>
                <input value={newAppSubject} onChange={e => setNewAppSubject(e.target.value)} placeholder="Muammo tavsifi" style={{ width: "100%", padding: "10px 12px", border: `1px solid ${COLORS.gray200}`, borderRadius: 8, fontSize: 14, outline: "none", fontFamily: "inherit", boxSizing: "border-box", marginBottom: 12 }} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  {appSent && <span style={{ fontSize: 13, color: COLORS.success }}>✅ Ariza qabul qilindi!</span>}
                  {!appSent && <span />}
                  <button onClick={submitApp} style={{ background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, padding: "10px 22px", fontSize: 14, cursor: "pointer", fontWeight: 500 }}>
                    Ariza yuborish →
                  </button>
                </div>
              </div>

              {/* Applications list */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {applications.map(a => {
                  const sc = statusColor(a.status);
                  const pc = priorityColor(a.priority);
                  return (
                    <div key={a.id} style={{ background: "#fff", border: `1px solid ${COLORS.gray200}`, borderRadius: 12, padding: 16, display: "flex", alignItems: "center", gap: 16 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 10, background: COLORS.gray50, border: `1px solid ${COLORS.gray200}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>🔧</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{a.subject}</div>
                        <div style={{ fontSize: 13, color: COLORS.gray600 }}>{a.name} · Xonadon {a.flat} · {a.date}</div>
                      </div>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span style={{ background: pc.bg, color: pc.color, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>{a.priority}</span>
                        <span style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}`, padding: "3px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{a.status}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* RESIDENTS */}
          {tab === "residents" && (
            <div>
              <h2 style={{ margin: "0 0 20px", fontSize: 20, fontWeight: 600 }}>Sakinlar ro'yxati</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
                {RESIDENTS.map(r => (
                  <div key={r.id} style={{ background: "#fff", border: `1px solid ${COLORS.gray200}`, borderRadius: 12, padding: 16, display: "flex", gap: 14, alignItems: "center" }}>
                    <div style={{ width: 48, height: 48, borderRadius: "50%", background: r.paid ? COLORS.successLight : COLORS.dangerLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16, color: r.paid ? COLORS.success : COLORS.danger, flexShrink: 0 }}>
                      {r.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{r.name}</div>
                      <div style={{ fontSize: 12, color: COLORS.gray600, marginTop: 2 }}>Xonadon {r.flat} · {r.floor}-qavat</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={{ background: r.paid ? COLORS.successLight : COLORS.dangerLight, color: r.paid ? COLORS.success : COLORS.danger, padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                        {r.paid ? "✓ To'lagan" : `−${Math.abs(r.balance).toLocaleString()} so'm`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
