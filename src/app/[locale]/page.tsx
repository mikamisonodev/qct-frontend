import type { NextPage } from "next";
import { Suspense } from "react";

import { HomeExplorer } from "@/components/home/home-explorer";

const Page: NextPage = () => {
    return (
        <Suspense>
            <HomeExplorer />
        </Suspense>
    );
};

export default Page;
