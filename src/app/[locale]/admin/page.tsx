"use client";

import {
    Activity,
    ArrowLeft,
    ArrowUpRight,
    AudioLines,
    BarChart3,
    Bell,
    CheckCircle2,
    CircleDashed,
    Download,
    MapPin,
    Mountain,
    Search,
    Sparkles,
    Users,
    XCircle,
} from "lucide-react";
import { useState } from "react";

import { Link } from "@/i18n/navigation";

type AdminTab = "audit-logs" | "analytics" | "registration-owner" | "poi-submission";

interface NavItem {
    id: AdminTab;
    label: string;
    sublabel: string;
    badge?: string;
}

const NAVIGATION_ITEMS: NavItem[] = [
    {
        id: "audit-logs",
        label: "Audit Logs",
        sublabel: "Nhật ký kiểm toán & thao tác hệ thống",
        badge: "1.420",
    },
    {
        id: "analytics",
        label: "Analytics",
        sublabel: "Phân tích lượt truy cập & nghe thuyết minh",
    },
    {
        id: "registration-owner",
        label: "Manage Registation Owner",
        sublabel: "Duyệt hồ sơ chủ cơ sở & quán ăn",
        badge: "3 mới",
    },
    {
        id: "poi-submission",
        label: "Manage POI Submission",
        sublabel: "Kiểm duyệt đề xuất điểm thắng cảnh",
        badge: "4 chờ",
    },
];

// Mock Data for POI Submissions
const INITIAL_POI_SUBMISSIONS = [
    {
        id: "SUB-101",
        name: "Đỉnh Mây Bà Đen (986m)",
        category: "Thắng cảnh núi",
        submittedBy: "Nguyễn Văn An",
        email: "an.nguyen@gmail.com",
        date: "25/10/2026",
        geofenceRadius: "150m",
        status: "pending",
        description:
            "Điểm săn mây lý tưởng buổi sáng sớm trên nóc nhà Nam Bộ với tầm nhìn 360 độ toàn cảnh tỉnh Tây Ninh.",
    },
    {
        id: "SUB-102",
        name: "Vườn hoa Vạn Sơn (Sun World)",
        category: "Khu tham quan hoa cảnh",
        submittedBy: "Sun World Ba Den",
        email: "contact@sunworld.vn",
        date: "24/10/2026",
        geofenceRadius: "120m",
        status: "approved",
        description: "Hàng trăm loài hoa xứ lạnh rực rỡ quanh năm tại quảng trường đỉnh núi Bà Đen.",
    },
    {
        id: "SUB-103",
        name: "Quán Trà Thảo Mộc Đỉnh Núi",
        category: "Nghỉ chân ẩm thực",
        submittedBy: "Trần Thị Bích",
        email: "bich.tran@gmail.com",
        date: "24/10/2026",
        geofenceRadius: "80m",
        status: "pending",
        description: "Phục vụ trà thảo dược địa phương và các loại bánh dân gian Tây Ninh cho du khách hành hương.",
    },
    {
        id: "SUB-104",
        name: "Động Thanh Long Núi Bà",
        category: "Di tích & Hang động",
        submittedBy: "Ban Quản lý Di tích",
        email: "bqldt@tayninh.gov.vn",
        date: "23/10/2026",
        geofenceRadius: "100m",
        status: "approved",
        description: "Hang động tự nhiên linh thiêng gắn liền với sự tích các bậc tiền nhân khai hoang mở cõi.",
    },
    {
        id: "SUB-105",
        name: "Khu cắm trại Thung lũng Ma Thiên Lãnh",
        category: "Dã ngoại & Cắm trại",
        submittedBy: "Lê Văn Hùng",
        email: "hung.trekking@gmail.com",
        date: "21/10/2026",
        geofenceRadius: "300m",
        status: "rejected",
        description: "Điểm cắm trại tự do phía chân thung lũng (chưa đủ điều kiện an toàn phòng cháy rừng).",
    },
];

// Mock Data for Registration Owners
const INITIAL_OWNERS = [
    {
        id: "OWN-201",
        businessName: "Tập đoàn Cáp treo Sun World Núi Bà",
        representative: "Lê Hoàng Nam",
        phone: "0276.353.6666",
        email: "sunworld.baden@sunworld.vn",
        serviceType: "Vận hành Cáp treo & Thắng cảnh Đỉnh",
        regDate: "25/10/2026",
        status: "pending",
        licenseNumber: "GPKD-700012889",
    },
    {
        id: "OWN-202",
        businessName: "Ẩm thực Chay Phước Lạc Chân Núi",
        representative: "Phạm Thị Mai",
        phone: "0918.234.567",
        email: "phuoclac.food@gmail.com",
        serviceType: "Nhà hàng Chay hành hương",
        regDate: "24/10/2026",
        status: "pending",
        licenseNumber: "GPKD-700034112",
    },
    {
        id: "OWN-203",
        businessName: "Xe điện Trung chuyển Du khách Núi Bà",
        representative: "Võ Quốc Cường",
        phone: "0276.388.9999",
        email: "xedien.baden@transport.vn",
        serviceType: "Dịch vụ vận chuyển nội khu",
        regDate: "22/10/2026",
        status: "verified",
        licenseNumber: "GPKD-700055421",
    },
    {
        id: "OWN-204",
        businessName: "Đặc sản Muối tôm & Bánh tráng Linh Sơn",
        representative: "Nguyễn Thị Hoa",
        phone: "0903.778.899",
        email: "dacsan.linhson@gmail.com",
        serviceType: "Quầy quà lưu niệm & Đặc sản",
        regDate: "20/10/2026",
        status: "verified",
        licenseNumber: "GPKD-700088910",
    },
    {
        id: "OWN-205",
        businessName: "Homestay Ma Thiên Lãnh Tự Phát",
        representative: "Trần Tuấn Kiệt",
        phone: "0977.112.334",
        email: "kiet.homestay@gmail.com",
        serviceType: "Lưu trú Homestay",
        regDate: "18/10/2026",
        status: "suspended",
        licenseNumber: "Chưa nộp giấy phép PCCC",
    },
];

// Mock Data for Audit Logs
const AUDIT_LOGS = [
    {
        id: "LOG-5001",
        timestamp: "25/10/2026 19:42:10",
        action: "APPROVE_POI_SUBMISSION",
        actor: "Admin (admin@baden.vn)",
        target: "POI-102 (Vườn hoa Vạn Sơn)",
        ipAddress: "192.168.1.8",
        status: "success",
        details: "Phê duyệt thông tin đề xuất điểm thắng cảnh kèm tọa độ và hình ảnh",
    },
    {
        id: "LOG-5002",
        timestamp: "25/10/2026 18:30:25",
        action: "VERIFY_OWNER_ACCOUNT",
        actor: "Admin (admin@baden.vn)",
        target: "OWN-203 (Xe điện Trung chuyển)",
        ipAddress: "192.168.1.8",
        status: "success",
        details: "Xác minh giấy phép kinh doanh và mở quyền quản lý dịch vụ",
    },
    {
        id: "LOG-5003",
        timestamp: "25/10/2026 17:15:00",
        action: "UPDATE_GEOFENCE_RADIUS",
        actor: "Tech_Admin (tech@baden.vn)",
        target: "POI-01 (Ga Cáp treo Bà Đen)",
        ipAddress: "192.168.1.14",
        status: "success",
        details: "Điều chỉnh bán kính kích hoạt Geofence từ 150m lên 200m",
    },
    {
        id: "LOG-5004",
        timestamp: "25/10/2026 15:40:12",
        action: "GENERATE_AI_TTS_AUDIO",
        actor: "AI_TTS_Worker_V2",
        target: "Audio [Tượng Phật Bà - Korean]",
        ipAddress: "127.0.0.1 (Internal)",
        status: "success",
        details: "Sinh file âm thanh thuyết minh AI tiếng Hàn thành công (3:50s)",
    },
    {
        id: "LOG-5005",
        timestamp: "25/10/2026 14:02:44",
        action: "REJECT_POI_SUBMISSION",
        actor: "Admin (admin@baden.vn)",
        target: "POI-105 (Khu cắm trại Ma Thiên Lãnh)",
        ipAddress: "192.168.1.8",
        status: "warning",
        details: "Từ chối đề xuất do chưa có thẩm định an toàn phòng chống cháy rừng",
    },
    {
        id: "LOG-5006",
        timestamp: "25/10/2026 09:12:33",
        action: "ADMIN_LOGIN_SUCCESS",
        actor: "Admin (admin@baden.vn)",
        target: "Admin Portal",
        ipAddress: "192.168.1.8",
        status: "success",
        details: "Đăng nhập xác thực quản trị viên thành công",
    },
];

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState<AdminTab>("audit-logs");
    const [poiSubmissions, setPoiSubmissions] = useState(INITIAL_POI_SUBMISSIONS);
    const [owners, setOwners] = useState(INITIAL_OWNERS);

    // Action handlers for POI Submissions
    const handleApprovePoi = (id: string) => {
        setPoiSubmissions(prev => prev.map(p => (p.id === id ? { ...p, status: "approved" } : p)));
    };

    const handleRejectPoi = (id: string) => {
        setPoiSubmissions(prev => prev.map(p => (p.id === id ? { ...p, status: "rejected" } : p)));
    };

    // Action handlers for Owners
    const handleVerifyOwner = (id: string) => {
        setOwners(prev => prev.map(o => (o.id === id ? { ...o, status: "verified" } : o)));
    };

    const handleDeclineOwner = (id: string) => {
        setOwners(prev => prev.map(o => (o.id === id ? { ...o, status: "suspended" } : o)));
    };

    return (
        <div className="min-h-dvh bg-zinc-950 text-zinc-100 w-full max-w-full overflow-x-hidden flex flex-col lg:flex-row">
            {/* Dark Sidebar matching exact user requirements */}
            <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-zinc-800 bg-zinc-950 lg:min-h-screen flex flex-col">
                {/* Brand Header */}
                <div className="flex h-16 items-center justify-between lg:justify-start gap-3 border-b border-zinc-800 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-green-700 text-white shadow-md">
                            <Mountain size={20} />
                        </div>
                        <div>
                            <h1 className="font-bold text-sm tracking-tight text-white">Bà Đen Admin</h1>
                            <p className="text-[11px] text-emerald-400 font-medium">Smart Tourism Portal</p>
                        </div>
                    </div>

                    <Link
                        href="/"
                        className="inline-flex lg:hidden h-8 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 text-xs text-zinc-300 hover:text-white"
                    >
                        <ArrowLeft className="size-3.5 text-emerald-400" />
                        <span>User</span>
                    </Link>
                </div>

                {/* Navigation Menu with Dotted Circle Icons */}
                <div className="p-3 sm:p-4 flex-1">
                    <p className="mb-2.5 px-3 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        Chức năng quản trị
                    </p>

                    <nav className="space-y-1">
                        {NAVIGATION_ITEMS.map(item => {
                            const isSelected = activeTab === item.id;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium transition-all text-left ${
                                        isSelected
                                            ? "bg-zinc-800/90 text-white shadow-xs border border-zinc-700"
                                            : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                    }`}
                                >
                                    {/* Dotted Circle Icon matching exact user spec */}
                                    <CircleDashed
                                        size={18}
                                        className={`shrink-0 transition-colors ${
                                            isSelected ? "text-emerald-400" : "text-zinc-500"
                                        }`}
                                    />

                                    <span className="truncate flex-1">{item.label}</span>

                                    {item.badge && (
                                        <span
                                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                                                isSelected
                                                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                                    : "bg-zinc-800 text-zinc-400"
                                            }`}
                                        >
                                            {item.badge}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Sidebar Footer User Info */}
                <div className="mt-auto border-t border-zinc-800 p-3 sm:p-4">
                    <div className="flex items-center justify-between gap-3 rounded-xl bg-zinc-900/80 p-3 border border-zinc-800/80">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600/20 text-emerald-400 font-bold text-xs shrink-0 border border-emerald-500/30">
                                AD
                            </div>
                            <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-zinc-200">Administrator</p>
                                <p className="text-[10px] text-zinc-400">admin@baden.vn</p>
                            </div>
                        </div>

                        <Link
                            href="/"
                            title="Quay lại trang người dùng"
                            className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors shrink-0"
                        >
                            <ArrowLeft className="size-4 text-emerald-400" />
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 min-w-0 flex flex-col">
                {/* Header */}
                <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-950/95 px-4 backdrop-blur sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 min-w-0">
                        <Link
                            href="/"
                            className="hidden sm:inline-flex lg:hidden h-9 shrink-0 items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 text-xs font-medium text-zinc-300 hover:text-white"
                        >
                            <ArrowLeft className="size-4 text-emerald-400 shrink-0" />
                            <span>Về trang User</span>
                        </Link>

                        <div className="min-w-0">
                            <p className="text-[11px] text-zinc-400 hidden sm:block truncate">
                                Admin Portal / {NAVIGATION_ITEMS.find(n => n.id === activeTab)?.label}
                            </p>
                            <h2 className="text-sm sm:text-base font-bold text-white truncate flex items-center gap-2">
                                <CircleDashed className="size-4 text-emerald-400 shrink-0" />
                                <span>{NAVIGATION_ITEMS.find(n => n.id === activeTab)?.label}</span>
                            </h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <div className="hidden md:flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-400">
                            <Search size={14} />
                            <span>Tìm kiếm nhanh...</span>
                        </div>

                        <button
                            type="button"
                            aria-label="Thông báo"
                            className="relative rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 hover:text-white transition-colors"
                        >
                            <Bell size={17} />
                            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-500" />
                        </button>
                    </div>
                </header>

                {/* Sub-Header Tab Switcher for Quick Mobile Navigation */}
                <div className="border-b border-zinc-800 bg-zinc-900/50 px-3 py-2 overflow-x-auto lg:hidden">
                    <div className="flex items-center gap-1.5 min-w-max">
                        {NAVIGATION_ITEMS.map(item => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                                    activeTab === item.id
                                        ? "bg-emerald-600 text-white"
                                        : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
                                }`}
                            >
                                <CircleDashed size={13} />
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Body Content according to selected tab */}
                <main className="flex-1 p-3.5 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
                    {/* TAB 1: AUDIT LOGS */}
                    {activeTab === "audit-logs" && (
                        <div className="space-y-4">
                            {/* Summary Bar */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
                                <div>
                                    <h3 className="font-bold text-white text-base">Audit Logs (Nhật ký kiểm toán)</h3>
                                    <p className="text-xs text-zinc-400 mt-0.5">
                                        Ghi lại toàn bộ thao tác phê duyệt, xác minh và cấu hình hệ thống Núi Bà Đen.
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        className="h-9 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 border border-zinc-700 transition-colors"
                                    >
                                        <Download className="size-3.5" />
                                        <span>Export CSV</span>
                                    </button>
                                </div>
                            </div>

                            {/* Logs Table */}
                            <div className="rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden shadow-sm">
                                <div className="overflow-x-auto w-full">
                                    <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                                        <thead className="bg-zinc-950/80 text-[11px] uppercase tracking-wider text-zinc-400 border-b border-zinc-800">
                                            <tr>
                                                <th className="px-4 py-3 font-semibold">Thời gian</th>
                                                <th className="px-4 py-3 font-semibold">Hành động (Action)</th>
                                                <th className="px-4 py-3 font-semibold">Người thực hiện</th>
                                                <th className="px-4 py-3 font-semibold">Đối tượng</th>
                                                <th className="px-4 py-3 font-semibold">IP Address</th>
                                                <th className="px-4 py-3 font-semibold">Trạng thái</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-zinc-800 text-zinc-300">
                                            {AUDIT_LOGS.map(log => (
                                                <tr key={log.id} className="hover:bg-zinc-800/40 transition-colors">
                                                    <td className="px-4 py-3 font-mono text-xs text-zinc-400">
                                                        {log.timestamp}
                                                    </td>
                                                    <td className="px-4 py-3 font-semibold text-emerald-400">
                                                        {log.action}
                                                    </td>
                                                    <td className="px-4 py-3 text-zinc-200 font-medium">{log.actor}</td>
                                                    <td className="px-4 py-3 text-zinc-300">
                                                        <div>{log.target}</div>
                                                        <div className="text-[11px] text-zinc-500 truncate max-w-xs">
                                                            {log.details}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 font-mono text-xs text-zinc-400">
                                                        {log.ipAddress}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span
                                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                                                log.status === "success"
                                                                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                                                    : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                                            }`}
                                                        >
                                                            {log.status === "success" ? (
                                                                <CheckCircle2 size={12} />
                                                            ) : (
                                                                <XCircle size={12} />
                                                            )}
                                                            <span>{log.status}</span>
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 2: ANALYTICS */}
                    {activeTab === "analytics" && (
                        <div className="space-y-5">
                            {/* Analytics Key Cards */}
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                                    <div className="flex items-center justify-between text-zinc-400 text-xs">
                                        <span>Lượt xem POI</span>
                                        <BarChart3 className="size-4 text-emerald-400" />
                                    </div>
                                    <div className="text-2xl font-bold text-white">142.850</div>
                                    <div className="text-xs text-emerald-400 flex items-center gap-1 font-semibold">
                                        <ArrowUpRight size={14} />
                                        <span>+22.4% so với tháng trước</span>
                                    </div>
                                </div>

                                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                                    <div className="flex items-center justify-between text-zinc-400 text-xs">
                                        <span>Lượt nghe Audio TTS</span>
                                        <AudioLines className="size-4 text-teal-400" />
                                    </div>
                                    <div className="text-2xl font-bold text-white">38.200</div>
                                    <div className="text-xs text-emerald-400 flex items-center gap-1 font-semibold">
                                        <ArrowUpRight size={14} />
                                        <span>+18.7% so với tháng trước</span>
                                    </div>
                                </div>

                                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                                    <div className="flex items-center justify-between text-zinc-400 text-xs">
                                        <span>Du khách tương tác</span>
                                        <Users className="size-4 text-indigo-400" />
                                    </div>
                                    <div className="text-2xl font-bold text-white">24.500</div>
                                    <div className="text-xs text-emerald-400 flex items-center gap-1 font-semibold">
                                        <ArrowUpRight size={14} />
                                        <span>+15.2% người dùng mới</span>
                                    </div>
                                </div>

                                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                                    <div className="flex items-center justify-between text-zinc-400 text-xs">
                                        <span>Kích hoạt Geofence</span>
                                        <Activity className="size-4 text-amber-400" />
                                    </div>
                                    <div className="text-2xl font-bold text-white">91.4%</div>
                                    <div className="text-xs text-zinc-400">Tỷ lệ tự động phát thành công</div>
                                </div>
                            </div>

                            {/* Detailed Language & Attraction Distribution */}
                            <div className="grid gap-4 sm:grid-cols-2">
                                {/* Language distribution */}
                                <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
                                    <h4 className="font-bold text-sm text-white flex items-center gap-2">
                                        <Sparkles className="size-4 text-emerald-400" />
                                        <span>Phân bố Ngôn ngữ Thuyết minh AI</span>
                                    </h4>

                                    <div className="space-y-2.5 text-xs">
                                        <div>
                                            <div className="flex justify-between text-zinc-300 mb-1">
                                                <span>🇻🇳 Tiếng Việt (VI)</span>
                                                <span className="font-semibold text-emerald-400">
                                                    62% (23.684 lượt)
                                                </span>
                                            </div>
                                            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-emerald-500 rounded-full"
                                                    style={{ width: "62%" }}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex justify-between text-zinc-300 mb-1">
                                                <span>🇬🇧 English (EN)</span>
                                                <span className="font-semibold text-teal-400">21% (8.022 lượt)</span>
                                            </div>
                                            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-teal-500 rounded-full"
                                                    style={{ width: "21%" }}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex justify-between text-zinc-300 mb-1">
                                                <span>🇰🇷 한국어 (KO)</span>
                                                <span className="font-semibold text-indigo-400">9% (3.438 lượt)</span>
                                            </div>
                                            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-indigo-500 rounded-full"
                                                    style={{ width: "9%" }}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex justify-between text-zinc-300 mb-1">
                                                <span>🇯🇵 日本語 (JA)</span>
                                                <span className="font-semibold text-amber-400">5% (1.910 lượt)</span>
                                            </div>
                                            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-amber-500 rounded-full"
                                                    style={{ width: "5%" }}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex justify-between text-zinc-300 mb-1">
                                                <span>🇨🇳 中文 (ZH)</span>
                                                <span className="font-semibold text-rose-400">3% (1.146 lượt)</span>
                                            </div>
                                            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-rose-500 rounded-full"
                                                    style={{ width: "3%" }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Top Destinations */}
                                <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
                                    <h4 className="font-bold text-sm text-white flex items-center gap-2">
                                        <MapPin className="size-4 text-emerald-400" />
                                        <span>Top Thắng cảnh Được Quan tâm Nhất</span>
                                    </h4>

                                    <div className="space-y-3 text-xs">
                                        <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800 flex items-center justify-between">
                                            <div>
                                                <div className="font-semibold text-white">
                                                    Tượng Phật Bà Tây Bổ Đà Sơn
                                                </div>
                                                <div className="text-[11px] text-zinc-400">
                                                    Độ cao: 986m • Geofence: 200m
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <span className="font-bold text-emerald-400">38.400</span>
                                                <span className="block text-[10px] text-zinc-500">lượt nghe</span>
                                            </div>
                                        </div>

                                        <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800 flex items-center justify-between">
                                            <div>
                                                <div className="font-semibold text-white">Ga Cáp treo Bà Đen</div>
                                                <div className="text-[11px] text-zinc-400">
                                                    Kỷ lục Guinness nhà ga lớn nhất
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <span className="font-bold text-teal-400">32.100</span>
                                                <span className="block text-[10px] text-zinc-500">lượt nghe</span>
                                            </div>
                                        </div>

                                        <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800 flex items-center justify-between">
                                            <div>
                                                <div className="font-semibold text-white">
                                                    Chùa Linh Sơn Tiên Thạch (Chùa Bà)
                                                </div>
                                                <div className="text-[11px] text-zinc-400">Ngôi cổ tự 300 năm tuổi</div>
                                            </div>
                                            <div className="text-right">
                                                <span className="font-bold text-indigo-400">29.600</span>
                                                <span className="block text-[10px] text-zinc-500">lượt nghe</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 3: MANAGE REGISTRATION OWNER */}
                    {activeTab === "registration-owner" && (
                        <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
                                <div>
                                    <h3 className="font-bold text-white text-base">Manage Registation Owner</h3>
                                    <p className="text-xs text-zinc-400 mt-0.5">
                                        Xem xét và xác minh hồ sơ đăng ký kinh doanh, dịch vụ và nhà hàng tại Núi Bà
                                        Đen.
                                    </p>
                                </div>
                                <span className="self-start sm:self-auto text-xs font-semibold px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                    {owners.filter(o => o.status === "pending").length} hồ sơ đang chờ duyệt
                                </span>
                            </div>

                            <div className="rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden shadow-sm">
                                <div className="overflow-x-auto w-full">
                                    <table className="w-full min-w-[720px] text-left text-xs sm:text-sm">
                                        <thead className="bg-zinc-950/80 text-[11px] uppercase tracking-wider text-zinc-400 border-b border-zinc-800">
                                            <tr>
                                                <th className="px-4 py-3 font-semibold">Tên đơn vị / Cơ sở</th>
                                                <th className="px-4 py-3 font-semibold">Người đại diện</th>
                                                <th className="px-4 py-3 font-semibold">Loại dịch vụ</th>
                                                <th className="px-4 py-3 font-semibold">Giấy phép</th>
                                                <th className="px-4 py-3 font-semibold">Trạng thái</th>
                                                <th className="px-4 py-3 font-semibold text-right">Thao tác</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-zinc-800 text-zinc-300">
                                            {owners.map(owner => (
                                                <tr key={owner.id} className="hover:bg-zinc-800/40 transition-colors">
                                                    <td className="px-4 py-3">
                                                        <div className="font-semibold text-white">
                                                            {owner.businessName}
                                                        </div>
                                                        <div className="text-[11px] text-zinc-400">
                                                            {owner.phone} • {owner.email}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 font-medium text-zinc-200">
                                                        {owner.representative}
                                                    </td>
                                                    <td className="px-4 py-3 text-zinc-300">{owner.serviceType}</td>
                                                    <td className="px-4 py-3 font-mono text-xs text-zinc-400">
                                                        {owner.licenseNumber}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span
                                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                                owner.status === "verified"
                                                                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                                                    : owner.status === "pending"
                                                                      ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                                                      : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                                                            }`}
                                                        >
                                                            {owner.status === "verified"
                                                                ? "Đã xác minh"
                                                                : owner.status === "pending"
                                                                  ? "Đang chờ"
                                                                  : "Tạm khóa"}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-right">
                                                        <div className="inline-flex items-center gap-1.5">
                                                            {owner.status === "pending" && (
                                                                <>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => handleVerifyOwner(owner.id)}
                                                                        className="h-7 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors"
                                                                    >
                                                                        Xác thực
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => handleDeclineOwner(owner.id)}
                                                                        className="h-7 px-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-rose-400 text-xs font-medium border border-zinc-700 transition-colors"
                                                                    >
                                                                        Từ chối
                                                                    </button>
                                                                </>
                                                            )}
                                                            {owner.status === "verified" && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleDeclineOwner(owner.id)}
                                                                    className="h-7 px-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-xs font-medium transition-colors"
                                                                >
                                                                    Khóa quyền
                                                                </button>
                                                            )}
                                                            {owner.status === "suspended" && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleVerifyOwner(owner.id)}
                                                                    className="h-7 px-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-emerald-400 text-xs font-medium transition-colors"
                                                                >
                                                                    Mở lại
                                                                </button>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 4: MANAGE POI SUBMISSION */}
                    {activeTab === "poi-submission" && (
                        <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
                                <div>
                                    <h3 className="font-bold text-white text-base">Manage POI Submission</h3>
                                    <p className="text-xs text-zinc-400 mt-0.5">
                                        Kiểm duyệt các đề xuất điểm tham quan, thắng cảnh và địa điểm mới trên Núi Bà
                                        Đen.
                                    </p>
                                </div>
                                <span className="self-start sm:self-auto text-xs font-semibold px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                    {poiSubmissions.filter(p => p.status === "pending").length} đề xuất đang chờ
                                </span>
                            </div>

                            <div className="rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden shadow-sm">
                                <div className="overflow-x-auto w-full">
                                    <table className="w-full min-w-[760px] text-left text-xs sm:text-sm">
                                        <thead className="bg-zinc-950/80 text-[11px] uppercase tracking-wider text-zinc-400 border-b border-zinc-800">
                                            <tr>
                                                <th className="px-4 py-3 font-semibold">Tên điểm đến đề xuất</th>
                                                <th className="px-4 py-3 font-semibold">Phân loại</th>
                                                <th className="px-4 py-3 font-semibold">Người gửi</th>
                                                <th className="px-4 py-3 font-semibold">Geofence</th>
                                                <th className="px-4 py-3 font-semibold">Trạng thái</th>
                                                <th className="px-4 py-3 font-semibold text-right">Kiểm duyệt</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-zinc-800 text-zinc-300">
                                            {poiSubmissions.map(poi => (
                                                <tr key={poi.id} className="hover:bg-zinc-800/40 transition-colors">
                                                    <td className="px-4 py-3">
                                                        <div className="font-semibold text-white">{poi.name}</div>
                                                        <div className="text-[11px] text-zinc-400 line-clamp-1 max-w-sm mt-0.5">
                                                            {poi.description}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-zinc-300">
                                                        <span className="px-2 py-0.5 rounded-md bg-zinc-800 text-[11px] font-medium">
                                                            {poi.category}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-zinc-300">
                                                        <div className="font-medium text-white">{poi.submittedBy}</div>
                                                        <div className="text-[11px] text-zinc-500">{poi.date}</div>
                                                    </td>
                                                    <td className="px-4 py-3 font-mono text-xs text-emerald-400">
                                                        {poi.geofenceRadius}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span
                                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                                poi.status === "approved"
                                                                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                                                    : poi.status === "pending"
                                                                      ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                                                      : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                                                            }`}
                                                        >
                                                            {poi.status === "approved"
                                                                ? "Đã duyệt"
                                                                : poi.status === "pending"
                                                                  ? "Đang chờ"
                                                                  : "Từ chối"}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-right">
                                                        <div className="inline-flex items-center gap-1.5">
                                                            {poi.status === "pending" && (
                                                                <>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => handleApprovePoi(poi.id)}
                                                                        className="h-7 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors"
                                                                    >
                                                                        Phê duyệt
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => handleRejectPoi(poi.id)}
                                                                        className="h-7 px-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-rose-400 text-xs font-medium border border-zinc-700 transition-colors"
                                                                    >
                                                                        Từ chối
                                                                    </button>
                                                                </>
                                                            )}
                                                            {poi.status === "approved" && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleRejectPoi(poi.id)}
                                                                    className="h-7 px-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-xs font-medium transition-colors"
                                                                >
                                                                    Gỡ bỏ
                                                                </button>
                                                            )}
                                                            {poi.status === "rejected" && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleApprovePoi(poi.id)}
                                                                    className="h-7 px-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-emerald-400 text-xs font-medium transition-colors"
                                                                >
                                                                    Duyệt lại
                                                                </button>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Footer */}
                    <footer className="pt-4 pb-2 text-center text-xs text-zinc-500">
                        Bà Đen Smart Guide · Hệ thống Quản trị Du lịch Thông minh Núi Bà Đen
                    </footer>
                </main>
            </div>
        </div>
    );
}
