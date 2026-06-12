import Card from "./card"

export default function List() {
    return (
        <div className="grid gird-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 py-4">
            <Card />
            <Card />
            <Card />
            <Card />
        </div>
    )
}
