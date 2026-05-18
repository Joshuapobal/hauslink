"use client";
import { useState } from "react";

// ─── Types ──────────────────────────────────────────────────────────────────

type PayStatus = "completed" | "pending" | "failed" | "refunded";
type PayMethod = "mtn" | "airtel" | "visa" | "bank";

interface Party { name: string; initials: string; bg: string; role: string; email: string; phone: string }
interface Tx {
  id: string; type: string; from: Party; to: Party;
  amount: number; method: PayMethod; status: PayStatus;
  date: string; property: string; description: string;
  ref: string; time: string; failureReason?: string;
}

// ─── Data ───────────────────────────────────────────────────────────────────

const P = {
  joshua:  { name: "Joshua Heri",      initials: "JH", bg: "bg-green-500",  role: "Tenant",   email: "joshua@email.com",  phone: "+250 781 234 567" },
  jean:    { name: "Jean Baptiste",    initials: "JB", bg: "bg-blue-600",   role: "Landlord", email: "jean@email.com",    phone: "+250 722 345 678" },
  abc:     { name: "ABC Company Ltd",  initials: "AC", bg: "bg-slate-500",  role: "Tenant",   email: "abc@company.rw",    phone: "+250 789 000 001" },
  grace:   { name: "Grace Uwimana",   initials: "GU", bg: "bg-green-400",  role: "Tenant",   email: "grace@email.com",   phone: "+250 781 234 568" },
  david:   { name: "David Mugisha",   initials: "DM", bg: "bg-green-600",  role: "Tenant",   email: "david@email.com",   phone: "+250 781 234 569" },
  alice:   { name: "Alice Uwase",     initials: "AU", bg: "bg-purple-500", role: "Tenant",   email: "alice@email.com",   phone: "+250 781 234 570" },
  aliceL:  { name: "Alice Uwase",     initials: "AU", bg: "bg-purple-500", role: "Landlord", email: "alice@email.com",   phone: "+250 781 234 570" },
  patrick: { name: "Patrick Habimana",initials: "PH", bg: "bg-amber-500",  role: "Tenant",   email: "patrick@email.com", phone: "+250 781 234 571" },
  patrickL:{ name: "Patrick Habimana",initials: "PH", bg: "bg-amber-500",  role: "Landlord", email: "patrick@email.com", phone: "+250 781 234 571" },
  sarah:   { name: "Sarah Nakato",    initials: "SN", bg: "bg-amber-400",  role: "Tenant",   email: "sarah@email.com",   phone: "+250 781 234 572" },
  sarahL:  { name: "Sarah Nakato",    initials: "SN", bg: "bg-amber-400",  role: "Landlord", email: "sarah@email.com",   phone: "+250 781 234 572" },
  nadia:   { name: "Nadia Kamali",    initials: "NK", bg: "bg-teal-500",   role: "Tenant",   email: "nadia@email.com",   phone: "+250 781 234 573" },
  gracewL: { name: "Grace Wanjiku",   initials: "GW", bg: "bg-teal-500",   role: "Landlord", email: "gracew@email.com",  phone: "+250 781 234 574" },
  kevin:   { name: "Kevin Mugabo",    initials: "KM", bg: "bg-green-500",  role: "Tenant",   email: "kevin@email.com",   phone: "+250 781 234 575" },
  davidL:  { name: "David Mugisha",   initials: "DM", bg: "bg-green-600",  role: "Landlord", email: "david@email.com",   phone: "+250 781 234 569" },
  robert:  { name: "Robert Mugabo",   initials: "RM", bg: "bg-gray-400",   role: "Tenant",   email: "robert@email.com",  phone: "+250 781 234 576" },
  platform:{ name: "HausLink Platform",initials:"HL", bg: "bg-indigo-600", role: "Platform", email: "support@hauslink.com",phone: "+250 788 347 887" },
};

const TXS: Tx[] = [
  { id:"HL-TXN-2026-001",type:"Monthly Rent",        from:P.joshua,  to:P.jean,     amount:450000,  method:"mtn",   status:"completed",date:"1 May 2026", property:"Modern 3 Bed Apt - Kacyiru",        description:"May 2026 rent payment",      ref:"MTN-REF-2026-847",  time:"09:15 AM" },
  { id:"HL-TXN-2026-002",type:"Monthly Rent",        from:P.abc,     to:P.jean,     amount:1200000, method:"bank",  status:"completed",date:"2 May 2026", property:"Office Space CBD",                  description:"May 2026 rent payment",      ref:"BNK-REF-2026-221",  time:"10:02 AM" },
  { id:"HL-TXN-2026-003",type:"Subscription",        from:P.grace,   to:P.platform, amount:5000,    method:"airtel",status:"completed",date:"1 May 2026", property:"N/A",                               description:"Monthly tenant plan",        ref:"AIR-REF-2026-391",  time:"08:30 AM" },
  { id:"HL-TXN-2026-004",type:"Monthly Rent",        from:P.david,   to:P.aliceL,   amount:320000,  method:"mtn",   status:"pending",  date:"1 May 2026", property:"2 Bed Apartment - Remera",          description:"May 2026 rent payment",      ref:"MTN-REF-2026-pending",time:"11:00 AM" },
  { id:"HL-TXN-2026-005",type:"Security Deposit",    from:P.patrick, to:P.sarahL,   amount:850000,  method:"mtn",   status:"completed",date:"28 Apr 2026",property:"4 Bed House - Gisozi",              description:"Security deposit — 2 months",ref:"MTN-REF-2026-798",  time:"14:22 AM" },
  { id:"HL-TXN-2026-006",type:"Monthly Rent",        from:P.alice,   to:P.patrickL, amount:380000,  method:"airtel",status:"failed",   date:"1 May 2026", property:"Studio - Kimihurura",               description:"May 2026 rent payment",      ref:"AIR-REF-2026-FAIL1",time:"09:05 AM", failureReason:"Insufficient funds in Airtel Money account ending in 567" },
  { id:"HL-TXN-2026-007",type:"Subscription",        from:P.joshua,  to:P.platform, amount:5000,    method:"mtn",   status:"completed",date:"1 May 2026", property:"N/A",                               description:"Monthly tenant plan",        ref:"MTN-REF-2026-848",  time:"09:16 AM" },
  { id:"HL-TXN-2026-008",type:"Featured Listing",    from:P.jean,    to:P.platform, amount:25000,   method:"mtn",   status:"completed",date:"1 May 2026", property:"Kacyiru Apartment",                 description:"Featured listing — monthly", ref:"MTN-REF-2026-850",  time:"10:30 AM" },
  { id:"HL-TXN-2026-009",type:"Landlord Registration",from:P.patrick,to:P.platform, amount:10000,   method:"mtn",   status:"completed",date:"10 Apr 2026",property:"N/A",                               description:"Landlord account registration",ref:"MTN-REF-2026-612", time:"12:00 PM" },
  { id:"HL-TXN-2026-010",type:"Monthly Rent",        from:P.nadia,   to:P.gracewL,  amount:280000,  method:"visa",  status:"failed",   date:"1 May 2026", property:"Executive Studio - Kimihurura",     description:"May 2026 rent payment",      ref:"VSA-REF-2026-FAIL2",time:"09:10 AM", failureReason:"Card declined — issuer rejected the transaction" },
  { id:"HL-TXN-2026-011",type:"Monthly Rent",        from:P.kevin,   to:P.davidL,   amount:380000,  method:"mtn",   status:"completed",date:"30 Apr 2026",property:"2 Bed Apt - Nyamirambo",            description:"April 2026 rent payment",    ref:"MTN-REF-2026-802",  time:"16:45 PM" },
  { id:"HL-TXN-2026-012",type:"Refund",              from:P.platform,to:P.robert,   amount:5000,    method:"mtn",   status:"refunded", date:"15 Apr 2026",property:"N/A",                               description:"Subscription refund",        ref:"MTN-REF-2026-REF1", time:"11:20 AM" },
  { id:"HL-TXN-2026-013",type:"Subscription",        from:P.alice,   to:P.platform, amount:5000,    method:"airtel",status:"failed",   date:"1 May 2026", property:"N/A",                               description:"Monthly tenant plan",        ref:"AIR-REF-2026-FAIL3",time:"08:55 AM", failureReason:"Airtel Money service temporarily unavailable" },
  { id:"HL-TXN-2026-014",type:"Monthly Rent",        from:P.sarah,   to:P.jean,     amount:450000,  method:"mtn",   status:"completed",date:"1 May 2026", property:"Kacyiru Apartment",                 description:"May 2026 rent payment",      ref:"MTN-REF-2026-851",  time:"09:40 AM" },
  { id:"HL-TXN-2026-015",type:"Security Deposit",    from:P.grace,   to:P.gracewL,  amount:280000,  method:"mtn",   status:"pending",  date:"1 May 2026", property:"Studio Kimihurura",                 description:"Security deposit — 1 month", ref:"MTN-REF-2026-pending2",time:"13:05 PM" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const STATUS_MAP: Record<PayStatus,{label:string;cls:string;icon:string}> = {
  completed:{ label:"Completed", cls:"bg-green-100 text-green-700",  icon:"✅" },
  pending:  { label:"Pending",   cls:"bg-amber-100 text-amber-700",  icon:"⏳" },
  failed:   { label:"Failed",    cls:"bg-red-100 text-red-600",      icon:"❌" },
  refunded: { label:"Refunded",  cls:"bg-purple-100 text-purple-700",icon:"↩️" },
};

const METHOD_MAP: Record<PayMethod,{label:string;icon:string}> = {
  mtn:   { label:"MTN MoMo",       icon:"🟡" },
  airtel:{ label:"Airtel Money",   icon:"🔴" },
  visa:  { label:"Visa/Mastercard",icon:"💳" },
  bank:  { label:"Bank Transfer",  icon:"🏦" },
};

function fmt(n:number){ return "RWF "+n.toLocaleString(); }

function Av({initials,bg,size="sm"}:{initials:string;bg:string;size?:"sm"|"lg"}){
  const sz = size==="lg"?"h-11 w-11 text-sm":"h-8 w-8 text-xs";
  return <div className={`${sz} ${bg} rounded-full flex items-center justify-center text-white font-bold shrink-0`}>{initials}</div>;
}

// ─── Refund Modal ─────────────────────────────────────────────────────────────

function RefundModal({tx,onClose}:{tx:Tx;onClose:()=>void}){
  const [amount,setAmount]=useState(tx.amount.toString());
  const [kind,setKind]=useState("full");
  const [reason,setReason]=useState("");
  const [note,setNote]=useState("");
  const [loading,setLoading]=useState(false);
  const [done,setDone]=useState(false);

  function handleSubmit(){
    if(!reason)return;
    setLoading(true);
    setTimeout(()=>{setLoading(false);setDone(true);setTimeout(onClose,1500);},1200);
  }

  return(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{backgroundColor:"rgba(0,0,0,0.5)"}}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="p-5 border-b border-gray-100 flex items-center gap-3">
          <div className="h-10 w-10 bg-amber-100 rounded-full flex items-center justify-center text-xl">↩️</div>
          <div>
            <p className="font-bold text-gray-900">Process Refund</p>
            <p className="text-xs text-gray-500">#{tx.id} — {fmt(tx.amount)}</p>
          </div>
        </div>
        {done?(
          <div className="p-8 text-center">
            <p className="text-2xl mb-2">✅</p>
            <p className="font-bold text-green-700">Refund initiated</p>
            <p className="text-xs text-gray-500 mt-1">Processing via {METHOD_MAP[tx.method].label}</p>
          </div>
        ):(
          <>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-2">Refund Type</label>
                <div className="flex gap-4">
                  {[["full","Full amount"],["partial","Partial amount"]].map(([v,l])=>(
                    <label key={v} className="flex items-center gap-2 cursor-pointer">
                      <div onClick={()=>setKind(v)} className={`h-4 w-4 rounded-full border-2 flex items-center justify-center shrink-0 ${kind===v?"border-amber-500":"border-gray-300"}`}>
                        {kind===v&&<div className="h-2 w-2 rounded-full bg-amber-500"/>}
                      </div>
                      <span className="text-sm text-gray-700">{l}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">Refund Amount (RWF)</label>
                <input value={amount} onChange={e=>{setAmount(e.target.value);if(kind==="full")setKind("partial");}}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"/>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">Reason *</label>
                <select value={reason} onChange={e=>setReason(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
                  <option value="">Select reason</option>
                  <option>Duplicate payment</option>
                  <option>Property no longer available</option>
                  <option>Landlord requested</option>
                  <option>Tenant requested</option>
                  <option>Dispute resolution</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">Refund To</label>
                <div className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                  <div className="h-3.5 w-3.5 rounded-full border-2 border-amber-500 flex items-center justify-center shrink-0">
                    <div className="h-2 w-2 rounded-full bg-amber-500"/>
                  </div>
                  <span className="text-sm text-gray-700">Original payment method ({METHOD_MAP[tx.method].label})</span>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">Admin Note</label>
                <textarea value={note} onChange={e=>setNote(e.target.value)} rows={2}
                  placeholder="Internal note about this refund..."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"/>
              </div>
            </div>
            <div className="p-5 border-t border-gray-100 flex gap-3">
              <button onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={handleSubmit} disabled={!reason||loading}
                className="flex-1 py-2 rounded-lg text-sm font-semibold text-white bg-amber-500 hover:bg-amber-600 disabled:opacity-40 transition-colors">
                {loading?"Processing…":"Process Refund"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Detail Panel ─────────────────────────────────────────────────────────────

function DetailPanel({tx,onClose,onRefund}:{tx:Tx;onClose:()=>void;onRefund:()=>void}){
  const fee = Math.round(tx.amount*0.02);
  const net = tx.amount - fee;
  const st = STATUS_MAP[tx.status];
  const isFailed = tx.status==="failed";

  return(
    <>
      <div className="fixed inset-0 z-20" style={{backgroundColor:"rgba(0,0,0,0.3)"}} onClick={onClose}/>
      <div className="fixed right-0 top-0 h-screen w-[400px] bg-white shadow-2xl z-30 flex flex-col">
        {/* Header */}
        <div className={`px-5 py-4 border-b flex items-start justify-between shrink-0 ${isFailed?"bg-red-600 border-red-500":"border-gray-100"}`} style={isFailed?{}:{backgroundColor:"#1e2a4a"}}>
          <div>
            <p className="text-base font-bold text-white">{isFailed?"❌ Payment Failed":"Transaction Details"}</p>
            <p className="text-xs text-white/60 mt-0.5">#{tx.id}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${st.cls}`}>{st.icon} {st.label}</span>
            <button onClick={onClose} className="ml-1 text-white/60 hover:text-white">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Failed reason */}
          {isFailed&&tx.failureReason&&(
            <div className="mx-4 mt-4 p-3 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-xs font-semibold text-red-700 mb-1">Failure Reason</p>
              <p className="text-sm text-red-600">{tx.failureReason}</p>
            </div>
          )}

          {/* Amount */}
          <div className="px-5 py-5 border-b border-gray-100 text-center">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{tx.type}</p>
            <p className={`text-3xl font-extrabold ${isFailed?"text-red-600":"text-green-600"}`}>{fmt(tx.amount)}</p>
            {tx.to.role!=="Platform"&&!isFailed&&(
              <div className="mt-2 space-y-0.5">
                <p className="text-xs text-amber-600">Platform fee (2%): {fmt(fee)}</p>
                <p className="text-xs font-semibold text-green-700">Net to {tx.to.role.toLowerCase()}: {fmt(net)}</p>
              </div>
            )}
          </div>

          {/* Parties */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Parties</p>
            <div className="grid grid-cols-2 gap-3">
              {([["FROM",tx.from],["TO",tx.to]] as [string,Party][]).map(([lbl,party])=>(
                <div key={lbl} className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">{lbl}</p>
                  <div className="flex items-center gap-2 mb-2">
                    <Av initials={party.initials} bg={party.bg}/>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">{party.name}</p>
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${party.role==="Tenant"?"bg-green-100 text-green-700":party.role==="Landlord"?"bg-purple-100 text-purple-700":"bg-indigo-100 text-indigo-700"}`}>{party.role}</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500 truncate">{party.email}</p>
                  <p className="text-[11px] text-gray-500">{party.phone}</p>
                  <button className="text-[11px] font-semibold text-purple-600 hover:text-purple-500 mt-1">View Profile →</button>
                </div>
              ))}
            </div>
          </div>

          {/* Property */}
          {tx.property!=="N/A"&&(
            <div className="px-5 py-4 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Property</p>
              <p className="text-sm font-semibold text-gray-900">{tx.property}</p>
              <p className="text-xs text-gray-500 mt-0.5">{tx.description}</p>
              <button className="text-xs font-semibold text-purple-600 hover:text-purple-500 mt-1">View Property →</button>
            </div>
          )}

          {/* Payment details */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Payment Details</p>
            <div className="space-y-2">
              {[
                ["Method",     `${METHOD_MAP[tx.method].icon} ${METHOD_MAP[tx.method].label}`],
                ["Reference",  tx.ref],
                ["Date",       `${tx.date} at ${tx.time}`],
                ["Processing", "2.3 seconds"],
                ["IP Address", "41.220.xx.xx (Rwanda)"],
              ].map(([k,v])=>(
                <div key={k} className="flex items-start justify-between gap-2">
                  <span className="text-xs text-gray-500 shrink-0">{k}</span>
                  <span className="text-xs font-semibold text-gray-800 text-right">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Platform fee */}
          {!isFailed&&tx.to.role!=="Platform"&&(
            <div className="px-5 py-4 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Platform Fee Breakdown</p>
              <div className="bg-purple-50 rounded-xl p-3 space-y-1.5">
                {[["Gross amount",fmt(tx.amount)],["Platform fee (2%)",fmt(fee)],["Net disbursed",fmt(net)]].map(([k,v])=>(
                  <div key={k} className="flex justify-between text-xs">
                    <span className="text-gray-600">{k}</span>
                    <span className="font-semibold text-gray-800">{v}</span>
                  </div>
                ))}
                <div className="flex justify-between text-xs pt-1.5 border-t border-purple-200">
                  <span className="text-gray-600">Fee collected</span>
                  <span className="font-bold text-green-700">✅ Yes</span>
                </div>
              </div>
            </div>
          )}

          {/* Timeline (normal only) */}
          {!isFailed&&(
            <div className="px-5 py-4 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Timeline</p>
              <div className="space-y-2">
                {["Payment initiated","Payment processing","Payment confirmed","Landlord notified","Tenant receipt sent"].map((s,i)=>{
                  const t = tx.time.replace(/(\d+):(\d+) (AM|PM)/,(_,h,m,ap)=>{
                    const sec = i*2; const ns = parseInt(m)*60+parseInt(h)*3600+sec;
                    const nh = Math.floor(ns/3600); const nm = Math.floor((ns%3600)/60); const ss = ns%60;
                    return `${String(nh).padStart(2,"0")}:${String(nm).padStart(2,"0")}:${String(ss).padStart(2,"0")} ${ap}`;
                  });
                  return(
                    <div key={s} className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-green-500 shrink-0"/>
                      <div className="flex-1 flex justify-between">
                        <span className="text-xs text-gray-700">{s}</span>
                        <span className="text-xs text-gray-400 font-mono">{t}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Failed admin actions */}
          {isFailed&&(
            <div className="px-5 py-4 border-b border-gray-100 space-y-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Admin Actions</p>
              <button className="w-full py-2.5 text-sm font-semibold text-blue-700 bg-blue-100 hover:bg-blue-200 rounded-xl transition-colors">📱 Send reminder to tenant</button>
              <button className="w-full py-2.5 text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">💬 Contact tenant</button>
              <button className="w-full py-2.5 text-sm font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-xl transition-colors">🔄 Manually retry payment</button>
              <button className="w-full py-2.5 text-sm font-semibold text-red-600 bg-red-100 hover:bg-red-200 rounded-xl transition-colors">❌ Mark as unrecoverable</button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 grid grid-cols-3 gap-2 shrink-0">
          <button className="py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl">⬇️ Receipt</button>
          <button onClick={onRefund} className="py-2 text-xs font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-xl">↩️ Refund</button>
          <button className="py-2 text-xs font-semibold text-red-600 bg-red-100 hover:bg-red-200 rounded-xl">🚨 Flag</button>
        </div>
      </div>
    </>
  );
}

// ─── Revenue Analytics ────────────────────────────────────────────────────────

const MONTHS = [
  {l:"Jan",v:67.5,h:75},{l:"Feb",v:67.5,h:75},{l:"Mar",v:90,h:100},
  {l:"Apr",v:90,h:100},{l:"May",v:89.1,h:99,current:true},{l:"Jun",v:null,h:60,proj:true},
];

function RevenueAnalytics(){
  return(
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-base font-bold text-gray-900 mb-6">Revenue Overview</h3>
      <div className="grid grid-cols-3 gap-8">
        {/* Bar chart */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-4">Monthly Revenue (RWF M)</p>
          <div className="flex items-end gap-2" style={{height:100}}>
            {MONTHS.map(m=>(
              <div key={m.l} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t-sm" style={{
                  height:`${m.h}%`,
                  backgroundColor:m.proj?"#c7d2fe":m.current?"#4f46e5":"#6366f1",
                  opacity:m.proj?0.7:1,
                }}/>
                <span className="text-[10px] text-gray-400">{m.l}</span>
                <span className="text-[10px] font-bold text-gray-600">{m.v??"~"}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Donut */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-4">Payment Methods</p>
          <div className="flex items-center gap-5">
            <div className="relative h-32 w-32 rounded-full shrink-0"
              style={{background:"conic-gradient(#eab308 0% 68%, #ef4444 68% 90%, #3b82f6 90% 100%)"}}>
              <div className="absolute inset-5 rounded-full bg-white flex flex-col items-center justify-center">
                <p className="text-[10px] text-gray-400 leading-none">Transactions</p>
                <p className="text-xs font-bold text-gray-800 mt-0.5">198</p>
              </div>
            </div>
            <div className="space-y-2">
              {[["bg-yellow-400","MTN MoMo","68%"],["bg-red-500","Airtel","22%"],["bg-blue-500","Card","10%"]].map(([c,l,p])=>(
                <div key={l} className="flex items-center gap-2">
                  <div className={`h-2.5 w-2.5 rounded-full ${c} shrink-0`}/>
                  <span className="text-xs text-gray-600">{l}</span>
                  <span className="text-xs font-bold text-gray-800 ml-1">{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Earnings breakdown */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-4">Platform Earnings</p>
          <div className="space-y-2.5">
            {[
              ["Rent fees (2%)",          "RWF 1,782,000"],
              ["Subscription fees",       "RWF 1,310,000"],
              ["Landlord registrations",  "RWF 380,000"],
              ["Featured listings",       "RWF 625,000"],
            ].map(([k,v])=>(
              <div key={k} className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{k}</span>
                <span className="text-xs font-semibold text-gray-800">{v}</span>
              </div>
            ))}
            <div className="border-t border-gray-200 pt-2.5 flex items-center justify-between">
              <span className="text-sm font-bold text-gray-800">Total Earnings</span>
              <span className="text-sm font-extrabold text-green-700">RWF 4,097,000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

type TabKey = "all"|"completed"|"pending"|"failed"|"refunded";
const TABS:{key:TabKey;label:string;count:number}[] = [
  {key:"all",label:"All",count:198},{key:"completed",label:"Completed",count:178},
  {key:"pending",label:"Pending",count:12},{key:"failed",label:"Failed",count:3},{key:"refunded",label:"Refunded",count:5},
];

export default function PaymentsPage(){
  const [activeTab,setActiveTab]=useState<TabKey>("all");
  const [search,setSearch]=useState("");
  const [statusF,setStatusF]=useState("");
  const [typeF,setTypeF]=useState("");
  const [methodF,setMethodF]=useState("");
  const [dateF,setDateF]=useState("");
  const [rowsPerPage,setRowsPerPage]=useState(15);
  const [viewTx,setViewTx]=useState<Tx|null>(null);
  const [refundTx,setRefundTx]=useState<Tx|null>(null);
  const [toast,setToast]=useState<string|null>(null);

  function showToast(m:string){setToast(m);setTimeout(()=>setToast(null),3000);}

  const filtered=TXS.filter(t=>{
    if(activeTab!=="all"&&t.status!==activeTab)return false;
    if(search&&!`${t.id} ${t.from.name} ${t.to.name} ${t.type}`.toLowerCase().includes(search.toLowerCase()))return false;
    return true;
  });

  const failedCount=TXS.filter(t=>t.status==="failed").length;

  return(
    <div className="p-6 space-y-5 min-h-screen" style={{backgroundColor:"#f8fafc"}}>
      {toast&&<div className="fixed top-5 right-5 z-[100] px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl bg-green-600">{toast}</div>}
      {viewTx&&<DetailPanel tx={viewTx} onClose={()=>setViewTx(null)} onRefund={()=>{setRefundTx(viewTx);setViewTx(null);}}/>}
      {refundTx&&<RefundModal tx={refundTx} onClose={()=>{setRefundTx(null);showToast("Refund initiated ↩️");}}/>}

      {/* Top bar */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments Management</h1>
          <p className="text-sm text-gray-500 mt-1">Monitor all platform transactions</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 bg-white hover:bg-gray-50 shadow-sm">Export CSV</button>
          <button className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 shadow-sm">Generate Report</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4">
        {[
          {label:"Total Revenue",    value:"RWF 89.1M",  note:"+16% vs last month", noteC:"text-green-600",  iconBg:"bg-amber-100",  iconC:"text-amber-500",  icon:"M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"},
          {label:"Platform Fees",    value:"RWF 1.78M",  note:"2% of all transactions",noteC:"text-purple-600",iconBg:"bg-purple-100",iconC:"text-purple-600",icon:"M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z"},
          {label:"Transactions",     value:"198",        note:"This month",         noteC:"text-gray-400",   iconBg:"bg-green-100",  iconC:"text-green-600",  icon:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"},
          {label:"Pending Payments", value:"12",         note:"Awaiting confirmation",noteC:"text-amber-600", iconBg:"bg-amber-100",  iconC:"text-amber-500",  icon:"M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"},
          {label:"Failed Payments",  value:failedCount.toString(),note:"Require attention",noteC:"text-red-600",iconBg:"bg-red-100",iconC:"text-red-500",icon:"M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"},
        ].map(s=>(
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className={`h-9 w-9 ${s.iconBg} rounded-xl flex items-center justify-center mb-3`}>
              <svg className={`h-5 w-5 ${s.iconC}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d={s.icon}/>
              </svg>
            </div>
            <p className="text-2xl font-extrabold text-gray-900">{s.value}</p>
            <p className="text-xs font-semibold text-gray-700 mt-0.5">{s.label}</p>
            <p className={`text-xs mt-0.5 font-semibold ${s.noteC}`}>{s.note}</p>
          </div>
        ))}
      </div>

      {/* Failed banner */}
      {failedCount>0&&(
        <div className="flex items-center justify-between bg-red-600 text-white rounded-2xl px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-xl">🚨</span>
            <p className="font-bold text-sm">{failedCount} payments failed and require attention</p>
          </div>
          <button onClick={()=>setActiveTab("failed")}
            className="px-4 py-2 bg-red-800 hover:bg-red-900 text-white text-sm font-semibold rounded-lg ml-6 transition-colors">
            Review Failed →
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-wrap gap-3">
        <input value={search} onChange={e=>setSearch(e.target.value)}
          placeholder="Search by tenant, landlord or transaction ID..."
          className="flex-1 min-w-[240px] border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"/>
        {[
          {v:statusF,s:setStatusF,opts:["All Status","Completed","Pending","Failed","Refunded"]},
          {v:typeF,  s:setTypeF,  opts:["All Types","Monthly Rent","Security Deposit","Subscription","Late Fee","Refund","Featured Listing"]},
          {v:methodF,s:setMethodF,opts:["All Methods","MTN Mobile Money","Airtel Money","Visa/Mastercard","Bank Transfer"]},
          {v:dateF,  s:setDateF,  opts:["All Time","Today","This Week","This Month","Last 3 Months"]},
        ].map((f,i)=>(
          <select key={i} value={f.v} onChange={e=>f.s(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
            {f.opts.map(o=><option key={o}>{o}</option>)}
          </select>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {TABS.map(t=>(
          <button key={t.key} onClick={()=>setActiveTab(t.key)}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors ${activeTab===t.key?"border-purple-600 text-purple-600":"border-transparent text-gray-500 hover:text-gray-700"}`}>
            {t.label} <span className="ml-1 text-xs opacity-70">({t.count})</span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {["Transaction ID","Type","From","To","Amount","Method","Status","Date","Actions"].map(h=>(
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.slice(0,rowsPerPage).map(tx=>{
                const st=STATUS_MAP[tx.status];
                const mt=METHOD_MAP[tx.method];
                const isFailed=tx.status==="failed";
                return(
                  <tr key={tx.id} className={`transition-colors ${isFailed?"bg-red-50/40 hover:bg-red-50":"hover:bg-gray-50"}`}>
                    <td className="px-4 py-3 text-xs font-bold text-indigo-600 whitespace-nowrap">#{tx.id}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-gray-700 whitespace-nowrap">{tx.type}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Av initials={tx.from.initials} bg={tx.from.bg}/>
                        <div>
                          <p className="text-xs font-semibold text-gray-900 whitespace-nowrap">{tx.from.name}</p>
                          <p className="text-[10px] text-gray-400">{tx.from.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Av initials={tx.to.initials} bg={tx.to.bg}/>
                        <div>
                          <p className="text-xs font-semibold text-gray-900 whitespace-nowrap">{tx.to.name}</p>
                          <p className="text-[10px] text-gray-400">{tx.to.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className="text-sm font-bold text-gray-900">{fmt(tx.amount)}</p>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-xs text-gray-600">{mt.icon} {mt.label}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${st.cls}`}>{st.icon} {st.label}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">{tx.date}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button onClick={()=>setViewTx(tx)}
                          className="px-2.5 py-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg">👁 View</button>
                        {(tx.status==="completed"||tx.status==="refunded")&&(
                          <button className="px-2.5 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg">⬇️ Receipt</button>
                        )}
                        {tx.status==="pending"&&(
                          <button className="px-2.5 py-1.5 text-xs font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg">🔄 Chase</button>
                        )}
                        {tx.status==="failed"&&(
                          <>
                            <button className="px-2.5 py-1.5 text-xs font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg">🔄 Retry</button>
                            <button className="px-2.5 py-1.5 text-xs font-semibold text-blue-700 bg-blue-100 hover:bg-blue-200 rounded-lg">💬 Contact</button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing 1–{Math.min(rowsPerPage,filtered.length)} of 198 transactions</p>
          <div className="flex items-center gap-4">
            <div className="flex gap-1">
              <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">←</button>
              {[1,2,3].map(p=>(
                <button key={p} className={`px-2.5 py-1 border rounded-lg text-sm font-semibold ${p===1?"border-indigo-600 bg-indigo-600 text-white":"border-gray-200 text-gray-500 hover:bg-gray-50"}`}>{p}</button>
              ))}
              <span className="text-gray-400 text-sm px-1 self-center">…</span>
              <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">14</button>
              <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">→</button>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Rows:</span>
              {[15,25,50].map(n=>(
                <button key={n} onClick={()=>setRowsPerPage(n)}
                  className={`text-sm font-semibold ${rowsPerPage===n?"text-indigo-600":"text-gray-400 hover:text-gray-600"}`}>{n}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <RevenueAnalytics/>
    </div>
  );
}
