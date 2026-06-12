import Header from "./header"
import Nav from "./nav"
import Content from "./content"
import Footer from "./footer"

export default function Example1() {
    return (
        <>
            <Header />
            <div style={{ display: "flex" }}>
                <Nav />
                <Content />
            </div>
            <Footer />
        </>
    )
}