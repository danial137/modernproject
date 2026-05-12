const Blog = async ({ params }) => {
    const { id } = await params
    return <div>{id}</div>
}

export default Blog