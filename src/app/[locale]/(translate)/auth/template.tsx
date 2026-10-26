import Image from "next/image";

export default function AuthTemplate({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative isolate min-h-screen overflow-hidden">
            <Image
                className="object-cover object-center"
                src="/assets/login-page.jpg"
                alt="Thành phố Hồ Chí Minh"
                sizes="100vw"
                priority
                fill
            />
            <div className="absolute inset-0 bg-slate-950/15" aria-hidden="true" />
            <div className="relative z-10">{children}</div>
        </div>
    );
}
