'use client';

import { useState, useEffect, useRef } from 'react';

// ── Types ────────────────────────────────────────────────────────────────────

type Status = 'Live' | 'Pending' | 'Draft' | 'Flagged' | 'Removed' | 'Rented';

interface Property {
  id: number;
  title: string;
  type: string;
  location: string;
  landlord: string;
  landlordEmail: string;
  status: Status;
  price: number;
  bedrooms: number;
  bathrooms: number;
  size: number;
  listed: string;
  views: number;
  applications: number;
  featured: boolean;
  flagReason?: string;
  description: string;
  image: string;
}

// ── Sample Data ───────────────────────────────────────────────────────────────

const PROPERTIES_DATA: Property[] = [
  {
    id: 1, title: 'Kigali Heights Apartment', type: 'Apartment', location: 'Kicukiro, Kigali',
    landlord: 'Alice Mukamurenzi', landlordEmail: 'alice.m@email.com', status: 'Live',
    price: 450000, bedrooms: 3, bathrooms: 2, size: 120, listed: '2026-03-12',
    views: 847, applications: 12, featured: true, description: 'Modern high-rise apartment with stunning city views, 24/7 security, and underground parking. Close to shopping malls and business district.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 2, title: 'Nyamirambo Studio', type: 'Studio', location: 'Nyamirambo, Kigali',
    landlord: 'Jean-Paul Habimana', landlordEmail: 'jp.habimana@email.com', status: 'Live',
    price: 120000, bedrooms: 1, bathrooms: 1, size: 35, listed: '2026-04-01',
    views: 523, applications: 6, featured: false, description: 'Cozy fully furnished studio in vibrant Nyamirambo neighbourhood. Walking distance to markets, restaurants, and public transport.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 3, title: 'Remera Family Home', type: 'House', location: 'Remera, Kigali',
    landlord: 'Christine Uwase', landlordEmail: 'c.uwase@email.com', status: 'Pending',
    price: 680000, bedrooms: 4, bathrooms: 3, size: 200, listed: '2026-04-28',
    views: 234, applications: 3, featured: false, description: 'Spacious family home with large garden, compound parking, and solar water heating. Close to schools and Remera hospital.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 4, title: 'Gisozi Bungalow', type: 'Bungalow', location: 'Gisozi, Kigali',
    landlord: 'Emmanuel Nkurunziza', landlordEmail: 'em.nkuru@email.com', status: 'Live',
    price: 350000, bedrooms: 3, bathrooms: 2, size: 140, listed: '2026-02-15',
    views: 612, applications: 8, featured: false, description: 'Well-maintained bungalow with private compound, backup generator, and water storage. Quiet residential area with easy highway access.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 5, title: 'Kimihurura Luxury Flat', type: 'Apartment', location: 'Kimihurura, Kigali',
    landlord: 'Sarah Kagame', landlordEmail: 's.kagame@email.com', status: 'Live',
    price: 900000, bedrooms: 4, bathrooms: 3, size: 180, listed: '2026-01-20',
    views: 1243, applications: 19, featured: false, description: 'Premium diplomatic-zone apartment with imported finishes, gym access, rooftop pool, and concierge service. Ideal for expats and senior professionals.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 6, title: 'Kanombe Budget Room', type: 'Room', location: 'Kanombe, Kigali',
    landlord: 'Pierre Niyomugabo', landlordEmail: 'p.niyo@email.com', status: 'Pending',
    price: 80000, bedrooms: 1, bathrooms: 1, size: 20, listed: '2026-05-02',
    views: 89, applications: 2, featured: false, description: 'Clean single room with shared kitchen and bathroom. Close to Kanombe market and bus stop. Suitable for students and young professionals.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 7, title: 'Kacyiru Modern Apt', type: 'Apartment', location: 'Kacyiru, Kigali',
    landlord: 'Rose Mukamana', landlordEmail: 'rose.m@email.com', status: 'Live',
    price: 520000, bedrooms: 3, bathrooms: 2, size: 130, listed: '2026-03-08',
    views: 778, applications: 11, featured: false, description: 'Contemporary apartment in government district. High-speed fibre internet, DSTV, and parking included. Short walk to parliament and ministry offices.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 8, title: 'Kibagabaga Townhouse', type: 'Townhouse', location: 'Kibagabaga, Kigali',
    landlord: 'David Irakoze', landlordEmail: 'd.irakoze@email.com', status: 'Flagged',
    price: 430000, bedrooms: 4, bathrooms: 3, size: 160, listed: '2026-02-28',
    views: 445, applications: 0, featured: false, flagReason: 'Misleading photos — listed images do not match actual property.',
    description: 'Townhouse with garden. Flagged for admin review due to content policy violation.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 9, title: 'Gasabo Villa', type: 'Villa', location: 'Gasabo, Kigali',
    landlord: 'Marie Umutoni', landlordEmail: 'm.umutoni@email.com', status: 'Pending',
    price: 1200000, bedrooms: 5, bathrooms: 4, size: 280, listed: '2026-05-10',
    views: 67, applications: 1, featured: false, description: 'Grand villa with swimming pool, landscaped garden, 3-car garage, and staff quarters. Premium gated community with 24/7 security and CCTV.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 10, title: 'Nyarutarama Manor', type: 'House', location: 'Nyarutarama, Kigali',
    landlord: 'Felix Ndahimana', landlordEmail: 'f.ndahimana@email.com', status: 'Live',
    price: 850000, bedrooms: 5, bathrooms: 4, size: 260, listed: '2026-01-05',
    views: 1087, applications: 15, featured: false, description: 'Executive residence in Kigali\'s most prestigious neighbourhood. Panoramic lake views, smart home systems, and professional security team.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 11, title: 'Kimironko Bedsitter', type: 'Bedsitter', location: 'Kimironko, Kigali',
    landlord: 'Agnes Uwimana', landlordEmail: 'a.uwimana@email.com', status: 'Removed',
    price: 65000, bedrooms: 1, bathrooms: 1, size: 18, listed: '2025-11-20',
    views: 302, applications: 0, featured: false, description: 'Removed from platform following repeated complaints and failure to respond to admin notices.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 12, title: 'Kicukiro 2BR', type: 'Apartment', location: 'Kicukiro, Kigali',
    landlord: 'Patrick Gasana', landlordEmail: 'p.gasana@email.com', status: 'Pending',
    price: 280000, bedrooms: 2, bathrooms: 1, size: 85, listed: '2026-05-08',
    views: 112, applications: 2, featured: false, description: 'Well-lit two-bedroom apartment in central Kicukiro. Near Sonatube market, schools, and public transport routes.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 13, title: 'Kagugu Heights', type: 'Apartment', location: 'Kagugu, Kigali',
    landlord: 'Therese Mukandoli', landlordEmail: 't.mukandoli@email.com', status: 'Live',
    price: 370000, bedrooms: 3, bathrooms: 2, size: 115, listed: '2026-03-25',
    views: 498, applications: 7, featured: false, description: 'Quiet residential apartment with mountain views. Compound parking, water storage, and backup power. Good access to northern highway.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 14, title: 'Bumbogo Cottage', type: 'Cottage', location: 'Bumbogo, Kigali',
    landlord: 'Claude Bizimungu', landlordEmail: 'c.bizimungu@email.com', status: 'Draft',
    price: 195000, bedrooms: 2, bathrooms: 1, size: 75, listed: '2026-05-14',
    views: 0, applications: 0, featured: false, description: 'Charming cottage with garden space. Currently being finalized by landlord before submission for review.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
  {
    id: 15, title: 'Gikondo Studio', type: 'Studio', location: 'Gikondo, Kigali',
    landlord: 'Diane Mutesi', landlordEmail: 'd.mutesi@email.com', status: 'Live',
    price: 150000, bedrooms: 1, bathrooms: 1, size: 40, listed: '2026-04-10',
    views: 387, applications: 5, featured: false, description: 'Modern studio in industrial-edge Gikondo. Close to Kigali Convention Centre, express buses, and supermarkets.',
    image: '/images/easy-rent-payments-on-the-go-with-HausLink.png',
  },
];

// ── Helpers ──────────────────────────────────────────────────────────────────

const STATUS_COLORS: Record<Status, string> = {
  Live: 'bg-green-100 text-green-700',
  Pending: 'bg-amber-100 text-amber-700',
  Draft: 'bg-gray-100 text-gray-600',
  Flagged: 'bg-red-100 text-red-700',
  Removed: 'bg-slate-200 text-slate-500',
  Rented: 'bg-blue-100 text-blue-700',
};

function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_COLORS[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${
        status === 'Live' ? 'bg-green-500' :
        status === 'Pending' ? 'bg-amber-500' :
        status === 'Draft' ? 'bg-gray-400' :
        status === 'Flagged' ? 'bg-red-500' :
        status === 'Removed' ? 'bg-slate-400' : 'bg-blue-500'
      }`} />
      {status}
    </span>
  );
}

function fmt(n: number) {
  return n.toLocaleString('en-US');
}

// ── Modal overlay ─────────────────────────────────────────────────────────────

function ModalOverlay({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {children}
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>(PROPERTIES_DATA);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [filterPrice, setFilterPrice] = useState('');
  const [filterBeds, setFilterBeds] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [sidePanel, setSidePanel] = useState<Property | null>(null);
  const [activeModal, setActiveModal] = useState<'approve' | 'reject' | 'flag' | 'feature' | 'remove' | null>(null);
  const [modalProp, setModalProp] = useState<Property | null>(null);

  // Modal form states
  const [approveChecks, setApproveChecks] = useState({ verified: false, photos: false, docs: false, pricing: false });
  const [approveNote, setApproveNote] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [rejectNote, setRejectNote] = useState('');
  const [flagCategory, setFlagCategory] = useState('');
  const [flagNote, setFlagNote] = useState('');
  const [flagAction, setFlagAction] = useState('suspend');
  const [featureDuration, setFeatureDuration] = useState('7');
  const [featurePosition, setFeaturePosition] = useState('homepage');
  const [removeSeverity, setRemoveSeverity] = useState('');
  const [removeNote, setRemoveNote] = useState('');
  const [removePermanent, setRemovePermanent] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // ── Stats ──────────────────────────────────────────────────────────────────

  const total = properties.length;
  const live = properties.filter(p => p.status === 'Live').length;
  const pending = properties.filter(p => p.status === 'Pending').length;
  const flagged = properties.filter(p => p.status === 'Flagged').length;
  const removed = properties.filter(p => p.status === 'Removed').length;

  // ── Filtering ──────────────────────────────────────────────────────────────

  const tabMap: Record<string, Status | ''> = {
    all: '', pending: 'Pending', live: 'Live', rented: 'Rented',
    flagged: 'Flagged', removed: 'Removed', draft: 'Draft',
  };

  const filtered = properties
    .filter(p => {
      const tabStatus = tabMap[activeTab];
      if (tabStatus && p.status !== tabStatus) return false;
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) &&
          !p.landlord.toLowerCase().includes(search.toLowerCase()) &&
          !p.location.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterType && p.type !== filterType) return false;
      if (filterLocation && !p.location.includes(filterLocation)) return false;
      if (filterPrice === 'under200k' && p.price >= 200000) return false;
      if (filterPrice === '200-500k' && (p.price < 200000 || p.price > 500000)) return false;
      if (filterPrice === '500k+' && p.price < 500000) return false;
      if (filterBeds && p.bedrooms !== parseInt(filterBeds)) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.listed).getTime() - new Date(a.listed).getTime();
      if (sortBy === 'oldest') return new Date(a.listed).getTime() - new Date(b.listed).getTime();
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'views') return b.views - a.views;
      if (sortBy === 'applications') return b.applications - a.applications;
      return 0;
    });

  const pendingProps = properties.filter(p => p.status === 'Pending');

  // ── Selection ──────────────────────────────────────────────────────────────

  const allSelected = filtered.length > 0 && filtered.every(p => selectedRows.has(p.id));
  const toggleAll = () => {
    if (allSelected) {
      setSelectedRows(prev => { const n = new Set(prev); filtered.forEach(p => n.delete(p.id)); return n; });
    } else {
      setSelectedRows(prev => { const n = new Set(prev); filtered.forEach(p => n.add(p.id)); return n; });
    }
  };
  const toggleRow = (id: number) => {
    setSelectedRows(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };

  // ── Modal helpers ──────────────────────────────────────────────────────────

  function openModal(modal: typeof activeModal, prop: Property) {
    setModalProp(prop);
    setActiveModal(modal);
    setOpenMenu(null);
    setApproveChecks({ verified: false, photos: false, docs: false, pricing: false });
    setApproveNote('');
    setRejectReason('');
    setRejectNote('');
    setFlagCategory('');
    setFlagNote('');
    setFlagAction('suspend');
    setFeatureDuration('7');
    setFeaturePosition('homepage');
    setRemoveSeverity('');
    setRemoveNote('');
    setRemovePermanent(false);
  }

  function closeModal() { setActiveModal(null); setModalProp(null); }

  function applyStatusChange(id: number, newStatus: Status) {
    setProperties(prev => prev.map(p => p.id === id ? { ...p, status: newStatus, featured: newStatus !== 'Live' ? false : p.featured } : p));
  }

  function handleApprove() {
    if (!modalProp) return;
    applyStatusChange(modalProp.id, 'Live');
    closeModal();
  }

  function handleReject() {
    if (!modalProp || !rejectReason) return;
    applyStatusChange(modalProp.id, 'Removed');
    closeModal();
  }

  function handleFlag() {
    if (!modalProp || !flagCategory) return;
    setProperties(prev => prev.map(p => p.id === modalProp.id ? { ...p, status: 'Flagged', flagReason: flagCategory } : p));
    closeModal();
  }

  function handleFeature() {
    if (!modalProp) return;
    setProperties(prev => prev.map(p => p.id === modalProp.id ? { ...p, featured: true } : p));
    closeModal();
  }

  function handleRemove() {
    if (!modalProp || !removeSeverity) return;
    applyStatusChange(modalProp.id, 'Removed');
    closeModal();
  }

  // ── Bulk actions ───────────────────────────────────────────────────────────

  function bulkApprove() {
    setProperties(prev => prev.map(p => selectedRows.has(p.id) && p.status === 'Pending' ? { ...p, status: 'Live' } : p));
    setSelectedRows(new Set());
  }
  function bulkFlag() {
    setProperties(prev => prev.map(p => selectedRows.has(p.id) ? { ...p, status: 'Flagged' } : p));
    setSelectedRows(new Set());
  }
  function bulkRemove() {
    setProperties(prev => prev.map(p => selectedRows.has(p.id) ? { ...p, status: 'Removed' } : p));
    setSelectedRows(new Set());
  }

  // ── Tabs ───────────────────────────────────────────────────────────────────

  const TABS = [
    { key: 'all', label: 'All Properties', count: total },
    { key: 'pending', label: 'Pending', count: pending },
    { key: 'live', label: 'Live', count: live },
    { key: 'rented', label: 'Rented', count: properties.filter(p => p.status === 'Rented').length },
    { key: 'flagged', label: 'Flagged', count: flagged },
    { key: 'removed', label: 'Removed', count: removed },
    { key: 'draft', label: 'Draft', count: properties.filter(p => p.status === 'Draft').length },
  ];

  const canApproveAll = approveChecks.verified && approveChecks.photos && approveChecks.docs && approveChecks.pricing;

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Top Bar ─────────────────────────────────────────────────────────── */}
      <div className="sticky top-0 z-20 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Properties Management</h1>
          <p className="text-xs text-gray-500 mt-0.5">Review, approve, and manage all listed properties</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-lg transition-colors" style={{ backgroundColor: '#6366f1' }}>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add Property
          </button>
        </div>
      </div>

      <div className="px-6 py-6 space-y-5">

        {/* ── Stats Row ───────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-5 gap-4">
          {[
            { label: 'Total Properties', value: total, icon: '🏠', color: 'text-gray-700', bg: 'bg-gray-100' },
            { label: 'Live Listings', value: live, icon: '✅', color: 'text-green-700', bg: 'bg-green-50', border: 'border-green-200' },
            { label: 'Pending Review', value: pending, icon: '⏳', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
            { label: 'Flagged', value: flagged, icon: '🚩', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
            { label: 'Removed', value: removed, icon: '🗑️', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
          ].map(stat => (
            <div key={stat.label} className={`${stat.bg} ${stat.border ? `border ${stat.border}` : ''} rounded-xl p-4`}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{stat.icon}</span>
                <span className="text-xs font-medium text-gray-500">{stat.label}</span>
              </div>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* ── Pending Review Banner ──────────────────────────────────────────── */}
        {pendingProps.length > 0 && (
          <div className="flex items-center justify-between bg-amber-50 border border-amber-200 rounded-xl px-5 py-3">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center text-sm">⏳</div>
              <div>
                <p className="text-sm font-semibold text-amber-800">
                  {pendingProps.length} {pendingProps.length === 1 ? 'property needs' : 'properties need'} your review
                </p>
                <p className="text-xs text-amber-600">Oldest: {pendingProps[0]?.title} — listed {pendingProps[0]?.listed}</p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('pending')}
              className="px-4 py-1.5 text-xs font-semibold text-amber-800 bg-amber-200 rounded-lg hover:bg-amber-300 transition-colors"
            >
              Review Now
            </button>
          </div>
        )}

        {/* ── Filter Bar ────────────────────────────────────────────────────── */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-48 relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search by title, landlord, or location…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          <select value={filterType} onChange={e => setFilterType(e.target.value)} className="px-3 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300">
            <option value="">All Types</option>
            {['Apartment', 'House', 'Studio', 'Bungalow', 'Villa', 'Townhouse', 'Room', 'Bedsitter', 'Cottage'].map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <select value={filterLocation} onChange={e => setFilterLocation(e.target.value)} className="px-3 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300">
            <option value="">All Locations</option>
            {['Kicukiro', 'Nyamirambo', 'Remera', 'Gisozi', 'Kimihurura', 'Kanombe', 'Kacyiru', 'Kibagabaga', 'Gasabo', 'Nyarutarama', 'Kimironko', 'Kagugu', 'Bumbogo', 'Gikondo'].map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <select value={filterPrice} onChange={e => setFilterPrice(e.target.value)} className="px-3 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300">
            <option value="">Any Price</option>
            <option value="under200k">Under RWF 200k</option>
            <option value="200-500k">RWF 200k – 500k</option>
            <option value="500k+">Over RWF 500k</option>
          </select>
          <select value={filterBeds} onChange={e => setFilterBeds(e.target.value)} className="px-3 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300">
            <option value="">Any Beds</option>
            {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} bed{n > 1 ? 's' : ''}</option>)}
          </select>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-3 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300">
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
            <option value="views">Most Views</option>
            <option value="applications">Most Applications</option>
          </select>
          {(search || filterType || filterLocation || filterPrice || filterBeds) && (
            <button
              onClick={() => { setSearch(''); setFilterType(''); setFilterLocation(''); setFilterPrice(''); setFilterBeds(''); }}
              className="px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* ── Status Tabs ───────────────────────────────────────────────────── */}
        <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl p-1 overflow-x-auto">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.key
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {tab.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                activeTab === tab.key ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* ── Main Layout: Table + Side Panel ───────────────────────────────── */}
        <div className="flex gap-5">

          {/* ── Table ─────────────────────────────────────────────────────── */}
          <div className="flex-1 min-w-0">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="w-10 px-4 py-3">
                      <input
                        type="checkbox"
                        checked={allSelected}
                        onChange={toggleAll}
                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600 text-xs uppercase tracking-wide">Property</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600 text-xs uppercase tracking-wide">Landlord</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600 text-xs uppercase tracking-wide">Status</th>
                    <th className="px-4 py-3 text-right font-semibold text-gray-600 text-xs uppercase tracking-wide">Price / mo</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-600 text-xs uppercase tracking-wide">Beds</th>
                    <th className="px-4 py-3 text-right font-semibold text-gray-600 text-xs uppercase tracking-wide">Views</th>
                    <th className="px-4 py-3 text-right font-semibold text-gray-600 text-xs uppercase tracking-wide">Apps</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600 text-xs uppercase tracking-wide">Listed</th>
                    <th className="w-10 px-4 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="py-16 text-center text-gray-400">
                        <div className="text-4xl mb-3">🏘️</div>
                        <p className="font-medium">No properties match your filters</p>
                        <p className="text-xs mt-1">Try adjusting the search or filter options above</p>
                      </td>
                    </tr>
                  ) : (
                    filtered.map((prop, idx) => (
                      <tr
                        key={prop.id}
                        className={`hover:bg-gray-50 transition-colors cursor-pointer ${
                          selectedRows.has(prop.id) ? 'bg-indigo-50' : idx % 2 === 0 ? '' : 'bg-gray-50/50'
                        } ${sidePanel?.id === prop.id ? 'bg-indigo-50 ring-2 ring-inset ring-indigo-300' : ''}`}
                        onClick={() => setSidePanel(sidePanel?.id === prop.id ? null : prop)}
                      >
                        <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            checked={selectedRows.has(prop.id)}
                            onChange={() => toggleRow(prop.id)}
                            className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-semibold text-gray-900 truncate max-w-[160px]">{prop.title}</span>
                                {prop.featured && (
                                  <span className="px-1.5 py-0.5 rounded text-xs font-bold bg-yellow-100 text-yellow-700 border border-yellow-300">★ Featured</span>
                                )}
                              </div>
                              <div className="text-xs text-gray-400 mt-0.5">{prop.type} · {prop.location}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-medium text-gray-700 text-xs">{prop.landlord}</div>
                          <div className="text-gray-400 text-xs truncate max-w-[140px]">{prop.landlordEmail}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="space-y-1">
                            <StatusBadge status={prop.status} />
                            {prop.flagReason && (
                              <div className="text-xs text-red-500 truncate max-w-[120px]">{prop.flagReason}</div>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-gray-800 text-xs whitespace-nowrap">
                          RWF {fmt(prop.price)}
                        </td>
                        <td className="px-4 py-3 text-center text-gray-600 text-xs">{prop.bedrooms}</td>
                        <td className="px-4 py-3 text-right text-gray-600 text-xs">{fmt(prop.views)}</td>
                        <td className="px-4 py-3 text-right">
                          <span className={`text-xs font-semibold ${prop.applications > 0 ? 'text-indigo-600' : 'text-gray-400'}`}>
                            {prop.applications}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">{prop.listed}</td>
                        <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                          <div className="relative" ref={openMenu === prop.id ? menuRef : null}>
                            <button
                              onClick={() => setOpenMenu(openMenu === prop.id ? null : prop.id)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
                            >
                              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                                <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
                              </svg>
                            </button>
                            {openMenu === prop.id && (
                              <div className="absolute right-0 top-full mt-1 z-30 w-44 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden">
                                <button onClick={() => { setSidePanel(prop); setOpenMenu(null); }} className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                  <span>👁️</span> View Details
                                </button>
                                {prop.status === 'Pending' && (
                                  <button onClick={() => openModal('approve', prop)} className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-green-700 hover:bg-green-50 transition-colors">
                                    <span>✅</span> Approve
                                  </button>
                                )}
                                {prop.status === 'Pending' && (
                                  <button onClick={() => openModal('reject', prop)} className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                                    <span>❌</span> Reject
                                  </button>
                                )}
                                {prop.status === 'Live' && !prop.featured && (
                                  <button onClick={() => openModal('feature', prop)} className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-yellow-700 hover:bg-yellow-50 transition-colors">
                                    <span>⭐</span> Feature
                                  </button>
                                )}
                                {prop.status !== 'Flagged' && prop.status !== 'Removed' && (
                                  <button onClick={() => openModal('flag', prop)} className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-orange-600 hover:bg-orange-50 transition-colors">
                                    <span>🚩</span> Flag
                                  </button>
                                )}
                                {prop.status !== 'Removed' && (
                                  <button onClick={() => openModal('remove', prop)} className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-red-700 hover:bg-red-50 transition-colors border-t border-gray-100">
                                    <span>🗑️</span> Remove
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50">
                <p className="text-xs text-gray-500">
                  Showing {filtered.length} of {total} properties
                </p>
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map(n => (
                    <button key={n} className={`h-8 w-8 rounded-lg text-xs font-medium transition-colors ${n === 1 ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>
                      {n}
                    </button>
                  ))}
                  <span className="text-gray-400 px-1">…</span>
                  <button className="h-8 w-8 rounded-lg text-xs font-medium text-gray-500 hover:bg-gray-100">8</button>
                </div>
              </div>
            </div>

            {/* ── Analytics Card ───────────────────────────────────────────── */}
            <div className="mt-5 bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>📈</span> Platform Analytics
              </h3>
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: 'Total Views (All Time)', value: fmt(properties.reduce((s, p) => s + p.views, 0)), icon: '👁️', color: 'text-indigo-600' },
                  { label: 'Total Applications', value: fmt(properties.reduce((s, p) => s + p.applications, 0)), icon: '📋', color: 'text-green-600' },
                  { label: 'Avg. Price / Month', value: `RWF ${fmt(Math.round(properties.filter(p => p.status === 'Live').reduce((s, p) => s + p.price, 0) / Math.max(1, live)))}`, icon: '💰', color: 'text-amber-600' },
                  { label: 'Featured Listings', value: String(properties.filter(p => p.featured).length), icon: '⭐', color: 'text-yellow-600' },
                ].map(stat => (
                  <div key={stat.label} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">{stat.icon}</span>
                      <span className="text-xs text-gray-500">{stat.label}</span>
                    </div>
                    <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4">
                {[
                  { label: 'Approval Rate', pct: Math.round((live / Math.max(1, live + removed)) * 100) },
                  { label: 'Avg. Views per Live Listing', pct: Math.round(properties.filter(p => p.status === 'Live').reduce((s, p) => s + p.views, 0) / Math.max(1, live)) },
                  { label: 'Pending → Live Conversion', pct: 72 },
                ].map(m => (
                  <div key={m.label}>
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>{m.label}</span>
                      <span className="font-semibold text-gray-700">{m.label.includes('Avg') ? m.pct : `${m.pct}%`}</span>
                    </div>
                    {!m.label.includes('Avg') && (
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${m.pct}%` }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right Side Panel ──────────────────────────────────────────── */}
          {sidePanel && (
            <div className="shrink-0 w-[400px] bg-white border border-gray-200 rounded-xl overflow-hidden self-start sticky top-[73px]">
              {/* Panel Header */}
              <div style={{ backgroundColor: '#1e2a4a' }} className="px-5 py-4 flex items-start justify-between">
                <div>
                  <h3 className="text-white font-bold text-sm leading-tight">{sidePanel.title}</h3>
                  <p className="text-white/60 text-xs mt-0.5">{sidePanel.type} · {sidePanel.location}</p>
                </div>
                <button onClick={() => setSidePanel(null)} className="text-white/50 hover:text-white transition-colors">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-5 space-y-5 max-h-[calc(100vh-160px)] overflow-y-auto">
                {/* Status + featured */}
                <div className="flex items-center gap-2">
                  <StatusBadge status={sidePanel.status} />
                  {sidePanel.featured && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700 border border-yellow-300">★ Featured</span>
                  )}
                </div>

                {/* Key stats */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Monthly Rent', value: `RWF ${fmt(sidePanel.price)}` },
                    { label: 'Property Size', value: `${sidePanel.size} m²` },
                    { label: 'Bedrooms', value: `${sidePanel.bedrooms} bed${sidePanel.bedrooms > 1 ? 's' : ''}` },
                    { label: 'Bathrooms', value: `${sidePanel.bathrooms} bath${sidePanel.bathrooms > 1 ? 's' : ''}` },
                    { label: 'Total Views', value: fmt(sidePanel.views) },
                    { label: 'Applications', value: String(sidePanel.applications) },
                  ].map(item => (
                    <div key={item.label} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-400">{item.label}</p>
                      <p className="font-bold text-gray-800 text-sm mt-0.5">{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* Landlord */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Landlord</p>
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-indigo-100 flex items-center justify-center text-sm font-bold text-indigo-700">
                      {sidePanel.landlord.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{sidePanel.landlord}</p>
                      <p className="text-xs text-gray-400">{sidePanel.landlordEmail}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Description</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{sidePanel.description}</p>
                </div>

                {/* Flag reason */}
                {sidePanel.flagReason && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-xs font-semibold text-red-700 mb-1">🚩 Flag Reason</p>
                    <p className="text-sm text-red-600">{sidePanel.flagReason}</p>
                  </div>
                )}

                <p className="text-xs text-gray-400">Listed on {sidePanel.listed}</p>

                {/* Panel actions */}
                <div className="space-y-2 pt-1">
                  {sidePanel.status === 'Pending' && (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => openModal('approve', sidePanel)}
                        className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors"
                      >
                        ✅ Approve
                      </button>
                      <button
                        onClick={() => openModal('reject', sidePanel)}
                        className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors"
                      >
                        ❌ Reject
                      </button>
                    </div>
                  )}
                  {sidePanel.status === 'Live' && !sidePanel.featured && (
                    <button
                      onClick={() => openModal('feature', sidePanel)}
                      className="w-full py-2.5 rounded-lg text-sm font-semibold text-yellow-800 bg-yellow-100 hover:bg-yellow-200 border border-yellow-300 transition-colors"
                    >
                      ⭐ Feature This Property
                    </button>
                  )}
                  {sidePanel.status !== 'Flagged' && sidePanel.status !== 'Removed' && (
                    <button
                      onClick={() => openModal('flag', sidePanel)}
                      className="w-full py-2.5 rounded-lg text-sm font-semibold text-orange-700 bg-orange-50 hover:bg-orange-100 border border-orange-200 transition-colors"
                    >
                      🚩 Flag Property
                    </button>
                  )}
                  {sidePanel.status !== 'Removed' && (
                    <button
                      onClick={() => openModal('remove', sidePanel)}
                      className="w-full py-2.5 rounded-lg text-sm font-semibold text-red-700 hover:bg-red-50 border border-red-200 transition-colors"
                    >
                      🗑️ Remove from Platform
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Bulk Actions Bar ────────────────────────────────────────────────── */}
      {selectedRows.size > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl shadow-2xl px-5 py-3">
            <span className="text-sm font-semibold text-gray-700">
              {selectedRows.size} {selectedRows.size === 1 ? 'property' : 'properties'} selected
            </span>
            <div className="w-px h-5 bg-gray-200" />
            <button onClick={bulkApprove} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors">
              ✅ Approve All
            </button>
            <button onClick={bulkFlag} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-orange-700 bg-orange-100 hover:bg-orange-200 transition-colors">
              🚩 Flag All
            </button>
            <button onClick={bulkRemove} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-red-700 bg-red-100 hover:bg-red-200 transition-colors">
              🗑️ Remove All
            </button>
            <button onClick={() => setSelectedRows(new Set())} className="ml-1 text-gray-400 hover:text-gray-600 transition-colors">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          MODALS
      ══════════════════════════════════════════════════════════════════════ */}

      {/* ── Approve Modal ─────────────────────────────────────────────────── */}
      {activeModal === 'approve' && modalProp && (
        <ModalOverlay onClose={closeModal}>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-xl">✅</div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Approve Property</h2>
                <p className="text-sm text-gray-500">{modalProp.title}</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-5 text-sm text-gray-600 space-y-1">
              <div className="flex justify-between"><span className="text-gray-400">Landlord</span><span className="font-medium">{modalProp.landlord}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Type</span><span className="font-medium">{modalProp.type} · {modalProp.location}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Price</span><span className="font-semibold text-green-700">RWF {fmt(modalProp.price)}/mo</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Size</span><span className="font-medium">{modalProp.bedrooms} bed · {modalProp.bathrooms} bath · {modalProp.size}m²</span></div>
            </div>

            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Approval Checklist</p>
            <div className="space-y-2.5 mb-5">
              {([
                ['verified', 'Landlord identity verified'],
                ['photos', 'Listing photos are genuine and accurate'],
                ['docs', 'Property documents submitted and valid'],
                ['pricing', 'Pricing is fair and within platform guidelines'],
              ] as [keyof typeof approveChecks, string][]).map(([key, label]) => (
                <label key={key} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={approveChecks[key]}
                    onChange={e => setApproveChecks(prev => ({ ...prev, [key]: e.target.checked }))}
                    className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                  />
                  <span className="text-sm text-gray-700">{label}</span>
                </label>
              ))}
            </div>

            <div className="mb-5">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Internal Note (optional)</label>
              <textarea
                value={approveNote}
                onChange={e => setApproveNote(e.target.value)}
                rows={2}
                placeholder="Add any notes for the record…"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300 resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button onClick={closeModal} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button
                onClick={handleApprove}
                disabled={!canApproveAll}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors ${canApproveAll ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
              >
                Confirm Approval
              </button>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* ── Reject Modal ──────────────────────────────────────────────────── */}
      {activeModal === 'reject' && modalProp && (
        <ModalOverlay onClose={closeModal}>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center text-xl">❌</div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Reject Property</h2>
                <p className="text-sm text-gray-500">{modalProp.title}</p>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-5 text-sm text-red-700">
              This will mark the listing as rejected and notify the landlord with your reason. The landlord may re-submit after fixing the issue.
            </div>

            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Rejection Reason *</label>
              <select
                value={rejectReason}
                onChange={e => setRejectReason(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300"
              >
                <option value="">Select a reason…</option>
                <option value="photos">Misleading or insufficient photos</option>
                <option value="pricing">Unrealistic pricing</option>
                <option value="incomplete">Incomplete listing information</option>
                <option value="docs">Missing or invalid property documents</option>
                <option value="duplicate">Duplicate listing</option>
                <option value="prohibited">Prohibited property type or content</option>
                <option value="other">Other (specify in notes)</option>
              </select>
            </div>

            <div className="mb-5">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Message to Landlord</label>
              <textarea
                value={rejectNote}
                onChange={e => setRejectNote(e.target.value)}
                rows={3}
                placeholder="Provide specific feedback so the landlord knows what to fix…"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button onClick={closeModal} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button
                onClick={handleReject}
                disabled={!rejectReason}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors ${rejectReason ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* ── Flag Modal ────────────────────────────────────────────────────── */}
      {activeModal === 'flag' && modalProp && (
        <ModalOverlay onClose={closeModal}>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-xl">🚩</div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Flag Property</h2>
                <p className="text-sm text-gray-500">{modalProp.title}</p>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Flag Category *</label>
              <select
                value={flagCategory}
                onChange={e => setFlagCategory(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
              >
                <option value="">Select category…</option>
                <option value="Misleading photos">Misleading photos</option>
                <option value="Fraudulent listing">Fraudulent listing</option>
                <option value="Safety concerns">Safety concerns</option>
                <option value="Policy violation">Policy violation</option>
                <option value="Tenant complaint">Tenant complaint</option>
                <option value="Pricing abuse">Pricing abuse</option>
                <option value="Unlicensed property">Unlicensed property</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Action to Take</label>
              <div className="space-y-2">
                {[
                  { val: 'suspend', label: 'Suspend listing (hide from tenants, notify landlord)' },
                  { val: 'review', label: 'Mark for review (keep visible, internal only)' },
                  { val: 'warn', label: 'Send warning to landlord only' },
                ].map(opt => (
                  <label key={opt.val} className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="flagAction"
                      value={opt.val}
                      checked={flagAction === opt.val}
                      onChange={() => setFlagAction(opt.val)}
                      className="mt-0.5 text-orange-600 focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Admin Notes</label>
              <textarea
                value={flagNote}
                onChange={e => setFlagNote(e.target.value)}
                rows={3}
                placeholder="Internal notes about this flag…"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button onClick={closeModal} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button
                onClick={handleFlag}
                disabled={!flagCategory}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors ${flagCategory ? 'bg-orange-600 hover:bg-orange-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
              >
                Confirm Flag
              </button>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* ── Feature Modal ─────────────────────────────────────────────────── */}
      {activeModal === 'feature' && modalProp && (
        <ModalOverlay onClose={closeModal}>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center text-xl">⭐</div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Feature Property</h2>
                <p className="text-sm text-gray-500">{modalProp.title}</p>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-5 text-sm text-yellow-800">
              Featured properties appear at the top of search results and on the homepage. This increases visibility significantly.
            </div>

            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Feature Duration</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { val: '7', label: '7 days' },
                  { val: '14', label: '14 days' },
                  { val: '30', label: '30 days' },
                  { val: '90', label: '90 days' },
                ].map(opt => (
                  <button
                    key={opt.val}
                    onClick={() => setFeatureDuration(opt.val)}
                    className={`py-2 rounded-lg text-sm font-semibold border transition-colors ${
                      featureDuration === opt.val
                        ? 'bg-yellow-500 text-white border-yellow-500'
                        : 'border-gray-200 text-gray-600 hover:border-yellow-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Placement</label>
              <select
                value={featurePosition}
                onChange={e => setFeaturePosition(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300"
              >
                <option value="homepage">Homepage hero section</option>
                <option value="search">Search results top</option>
                <option value="both">Both homepage + search</option>
              </select>
            </div>

            <div className="flex gap-3">
              <button onClick={closeModal} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button
                onClick={handleFeature}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-yellow-500 hover:bg-yellow-600 transition-colors"
              >
                ⭐ Feature for {featureDuration} Days
              </button>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* ── Remove Modal ──────────────────────────────────────────────────── */}
      {activeModal === 'remove' && modalProp && (
        <ModalOverlay onClose={closeModal}>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center text-xl">🗑️</div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Remove Property</h2>
                <p className="text-sm text-gray-500">{modalProp.title}</p>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-5 text-sm text-red-700">
              Removing this property will hide it from all tenants immediately. The landlord will be notified with your reason. This action can be reversed by admin.
            </div>

            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Removal Reason *</label>
              <select
                value={removeSeverity}
                onChange={e => setRemoveSeverity(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300"
              >
                <option value="">Select reason…</option>
                <option value="fraud">Confirmed fraud or scam</option>
                <option value="illegal">Illegal property or activity</option>
                <option value="safety">Critical safety hazard</option>
                <option value="repeated">Repeated policy violations</option>
                <option value="landlord">Landlord account suspended</option>
                <option value="request">Landlord removal request</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Notes to Landlord</label>
              <textarea
                value={removeNote}
                onChange={e => setRemoveNote(e.target.value)}
                rows={3}
                placeholder="Explain the reason and any next steps…"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 resize-none"
              />
            </div>

            <label className="flex items-center gap-3 cursor-pointer mb-5">
              <input
                type="checkbox"
                checked={removePermanent}
                onChange={e => setRemovePermanent(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
              />
              <span className="text-sm text-gray-700">Permanently ban landlord from re-listing this property</span>
            </label>

            <div className="flex gap-3">
              <button onClick={closeModal} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button
                onClick={handleRemove}
                disabled={!removeSeverity}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors ${removeSeverity ? 'bg-red-700 hover:bg-red-800' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
              >
                Remove Property
              </button>
            </div>
          </div>
        </ModalOverlay>
      )}
    </div>
  );
}




