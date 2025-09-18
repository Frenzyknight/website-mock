import NewsHeaderSection from "@/app/(core)/news/components/NewsHeaderSection"
import NewsMasonrySection from "@/app/(core)/news/components/NewsMasonrySection"
import NewsDocumentSection from "@/app/(core)/news/components/NewsDocumentSection"
import NewsEventsSection from "@/app/(core)/news/components/NewsEventsSection"
export default function News() {
    return (
        <main>
            <NewsHeaderSection/>
            <NewsMasonrySection/>
            <NewsDocumentSection/>
            <NewsEventsSection/>
        </main>
    )

}