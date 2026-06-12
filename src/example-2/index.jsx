import Header from "./header"
import Carousel from "./carousel"
import List from "./list"
import Footer from "./footer"

export default function Example2() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <div className="flex-grow max-w-7xl mx-auto p-4">
                <Carousel />
                <List />
            </div>
            <Footer />
        </div>
    )
}
