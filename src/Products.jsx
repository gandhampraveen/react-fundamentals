export const Products =(props) => {
    console.log(props)
    return (
        <div>
            <h3>{props.title}</h3>
            <p>price:${props.price}</p>
            <p>inStock:{props.inStock? "Yes" : "No"}</p>
            <p>categories:{props.categories.join(",")}</p>
        </div>
    )

     
}