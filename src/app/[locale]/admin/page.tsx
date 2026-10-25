import {
    Activity,
    ArrowDownRight,
    ArrowUpRight,
    AudioLines,
    Bell,
    CheckCircle2,
    ClipboardCheck,
    Clock3,
    LayoutDashboard,
    MapPin,
    MapPinned,
    Search,
    Settings,
    ShieldCheck,
    Users,
} from "lucide-react";

const navigation = [
    { label: "Tổng quan", icon: LayoutDashboard, active: true },
    { label: "Quản lý POI", icon: MapPinned },
    { label: "Kiểm duyệt nội dung", icon: ClipboardCheck },
    { label: "Đăng ký chủ quán", icon: CheckCircle2 },
    { label: "Người dùng", icon: Users },
    { label: "Vai trò & quyền hạn", icon: ShieldCheck },
    { label: "Thống kê", icon: Activity },
    { label: "Nhật ký hoạt động", icon: Clock3 },
    { label: "Quản lý Audio", icon: AudioLines },
    { label: "Cài đặt", icon: Settings },
];

const statistics = [
    {
        label: "Tổng số POI",
        value: "128",
        change: "+12%",
        description: "so với tháng trước",
        icon: MapPin,
        color: "bg-orange-100 text-orange-600",
        positive: true,
    },
    {
        label: "Chờ kiểm duyệt",
        value: "12",
        change: "Cần xử lý",
        description: "đề xuất đang chờ",
        icon: ClipboardCheck,
        color: "bg-amber-100 text-amber-600",
        positive: false,
    },
    {
        label: "Người dùng",
        value: "1.284",
        change: "+8,5%",
        description: "so với tháng trước",
        icon: Users,
        color: "bg-blue-100 text-blue-600",
        positive: true,
    },
    {
        label: "Audio hoàn tất",
        value: "356",
        change: "92%",
        description: "tỷ lệ hoàn thành mẫu",
        icon: AudioLines,
        color: "bg-emerald-100 text-emerald-600",
        positive: true,
    },
];

const activities = [
    {
        title: "Đề xuất POI mới",
        detail: "Chủ quán gửi địa điểm mới",
        user: "Nguyễn Văn A",
        time: "09:30",
        status: "Đang chờ",
        statusStyle: "bg-amber-100 text-amber-700",
    },
    {
        title: "Cập nhật nội dung POI",
        detail: "Thay đổi mô tả địa điểm",
        user: "Trần Thị B",
        time: "09:15",
        status: "Hoàn tất",
        statusStyle: "bg-emerald-100 text-emerald-700",
    },
    {
        title: "Đăng ký chủ quán",
        detail: "Yêu cầu xác minh tài khoản",
        user: "Lê Văn C",
        time: "08:45",
        status: "Đang chờ",
        statusStyle: "bg-amber-100 text-amber-700",
    },
    {
        title: "Tạo nội dung Audio",
        detail: "Tạo thuyết minh tiếng Anh",
        user: "Admin",
        time: "08:20",
        status: "Hoàn tất",
        statusStyle: "bg-emerald-100 text-emerald-700",
    },
];

export default function AdminPage() {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            {/* Sidebar */}
            <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
                <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 text-white">
                        <MapPinned size={23} />
                    </div>
                    <div>
                        <h1 className="font-bold text-slate-900">Quan4 Admin</h1>
                        <p className="text-xs text-slate-500">Culinary Tourism</p>
                    </div>
                </div>

                <div className="px-4 pt-6">
                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Quản lý hệ thống
                    </p>

                    <nav className="space-y-1">
                        {navigation.map(item => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.label}
                                    title={
                                        item.active
                                            ? "Trang hiện tại"
                                            : "Chức năng sẽ được phát triển ở commit tiếp theo"
                                    }
                                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${
                                        item.active ? "bg-orange-50 text-orange-700" : "text-slate-500"
                                    }`}
                                >
                                    <Icon size={19} />
                                    <span>{item.label}</span>

                                    {item.active && <span className="ml-auto h-2 w-2 rounded-full bg-orange-600" />}
                                </div>
                            );
                        })}
                    </nav>
                </div>

                <div className="mt-auto border-t border-slate-100 p-4">
                    <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">
                            A
                        </div>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold">Administrator</p>
                            <p className="text-xs text-slate-500">Quản trị viên</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main content */}
            <div className="min-w-0 lg:pl-64">
                {/* Header */}
                <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur sm:px-8">
                    <div>
                        <p className="text-sm text-slate-500">Hệ thống quản trị / Tổng quan</p>
                        <h2 className="mt-1 text-xl font-bold text-slate-900">Admin Dashboard</h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 md:flex">
                            <Search size={17} className="text-slate-400" />
                            <span className="text-sm text-slate-400">Tìm kiếm...</span>
                        </div>

                        <button
                            type="button"
                            aria-label="Thông báo"
                            className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
                        >
                            <Bell size={19} />
                            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
                        </button>
                    </div>
                </header>

                <main className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8">
                    {/* Welcome */}
                    <section className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-r from-orange-700 to-orange-500 p-6 text-white sm:flex-row sm:items-center sm:p-8">
                        <div>
                            <p className="text-sm text-orange-100">BẢNG ĐIỀU KHIỂN</p>
                            <h3 className="mt-2 text-2xl font-bold">Chào mừng trở lại, Admin!</h3>
                            <p className="mt-2 max-w-xl text-sm leading-6 text-orange-50">
                                Theo dõi hoạt động của hệ thống du lịch ẩm thực Quận 4 và xử lý các công việc quản trị
                                tại đây.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 self-start rounded-xl bg-white/15 px-4 py-3 text-sm sm:self-center">
                            <Activity size={18} />
                            Tổng quan hệ thống
                        </div>
                    </section>

                    {/* Statistics */}
                    <section>
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900">Thống kê tổng quan</h3>
                                <p className="mt-1 text-sm text-slate-500">Các chỉ số minh họa của hệ thống</p>
                            </div>
                            <span className="rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700">
                                Dữ liệu mẫu
                            </span>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                            {statistics.map(stat => {
                                const Icon = stat.icon;

                                return (
                                    <article
                                        key={stat.label}
                                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                                    >
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm text-slate-500">{stat.label}</p>
                                            <div className={`rounded-xl p-2.5 ${stat.color}`}>
                                                <Icon size={20} />
                                            </div>
                                        </div>

                                        <p className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
                                            {stat.value}
                                        </p>

                                        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
                                            {stat.positive ? (
                                                <ArrowUpRight size={15} className="text-emerald-600" />
                                            ) : (
                                                <ArrowDownRight size={15} className="text-amber-600" />
                                            )}
                                            <span
                                                className={
                                                    stat.positive
                                                        ? "font-semibold text-emerald-600"
                                                        : "font-semibold text-amber-600"
                                                }
                                            >
                                                {stat.change}
                                            </span>
                                            <span className="text-slate-400">{stat.description}</span>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </section>

                    {/* Quick actions */}
                    <section>
                        <h3 className="mb-4 text-lg font-bold text-slate-900">Truy cập nhanh</h3>

                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            <div className="rounded-2xl border border-slate-200 bg-white p-5">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-orange-100 p-3 text-orange-700">
                                        <MapPinned size={22} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Quản lý POI</h4>
                                        <p className="text-sm text-slate-500">Điểm tham quan và quán ăn</p>
                                    </div>
                                </div>
                                <p className="mt-4 text-sm text-slate-500">
                                    Quản lý thông tin, tọa độ và trạng thái hoạt động của địa điểm.
                                </p>
                                <p className="mt-4 text-xs font-medium text-orange-700">Sẽ triển khai ở Phần 2</p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-5">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
                                        <ClipboardCheck size={22} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Kiểm duyệt</h4>
                                        <p className="text-sm text-slate-500">Đăng ký và đề xuất POI</p>
                                    </div>
                                </div>
                                <p className="mt-4 text-sm text-slate-500">
                                    Xem xét yêu cầu đăng ký chủ quán và nội dung do chủ quán gửi lên.
                                </p>
                                <p className="mt-4 text-xs font-medium text-orange-700">Sẽ triển khai ở Phần 3</p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-5">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                                        <Users size={22} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Người dùng</h4>
                                        <p className="text-sm text-slate-500">Tài khoản và phân quyền</p>
                                    </div>
                                </div>
                                <p className="mt-4 text-sm text-slate-500">
                                    Theo dõi tài khoản, vai trò và quyền truy cập trong hệ thống.
                                </p>
                                <p className="mt-4 text-xs font-medium text-orange-700">Sẽ triển khai ở Phần 4</p>
                            </div>
                        </div>
                    </section>

                    {/* Recent activities */}
                    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h3 className="font-bold text-slate-900">Hoạt động gần đây</h3>
                                <p className="mt-1 text-sm text-slate-500">Minh họa các hoạt động quản trị</p>
                            </div>

                            <span className="text-xs text-slate-400">Dữ liệu mẫu</span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[650px] text-left text-sm">
                                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                                    <tr>
                                        <th className="px-5 py-4 font-semibold">Hoạt động</th>
                                        <th className="px-5 py-4 font-semibold">Người thực hiện</th>
                                        <th className="px-5 py-4 font-semibold">Thời gian</th>
                                        <th className="px-5 py-4 font-semibold">Trạng thái</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {activities.map(activity => (
                                        <tr key={`${activity.title}-${activity.time}`} className="hover:bg-slate-50">
                                            <td className="px-5 py-4">
                                                <p className="font-medium text-slate-800">{activity.title}</p>
                                                <p className="mt-1 text-xs text-slate-500">{activity.detail}</p>
                                            </td>
                                            <td className="px-5 py-4 text-slate-600">{activity.user}</td>
                                            <td className="px-5 py-4 text-slate-500">{activity.time}</td>
                                            <td className="px-5 py-4">
                                                <span
                                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${activity.statusStyle}`}
                                                >
                                                    {activity.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <footer className="pb-4 text-center text-xs text-slate-400">
                        Quan4 Culinary Tourism · Admin Portal
                    </footer>
                </main>
            </div>
        </div>
    );
}
