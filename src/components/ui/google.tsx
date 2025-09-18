import Script from "next/script";
const Analytics = () => {
    return (
        <>
            <Script async src="https://www.googletagmanager.com/gtag/js?id=G-0X6MG4NL7B"></Script>
            <Script>
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());

                    gtag('config', 'G-0X6MG4NL7B');
                `}
            </Script>

        </>
    )
}
export default Analytics;