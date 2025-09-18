import CareersHeroSection from "@/app/(core)/careers/components/CareersHeroSection"
import CareersFeatureSection from "@/app/(core)/careers/components/CareersFeatureSection"
import CareersJobSection from "@/app/(core)/careers/components/CareersJobSection"
import CareersFeatureTwoSection from "@/app/(core)/careers/components/CareersFeatureTwoSection"
import CareersEarlySection from "@/app/(core)/careers/components/CareersEarlySection"
export default function Careers() {
    return (
        <main>
            <CareersHeroSection />
            <CareersFeatureSection />
            <CareersEarlySection />
            <CareersFeatureTwoSection />
            <CareersJobSection />
        </main>
    )
}