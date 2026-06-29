export const cardwrappper=({title,children}) =>{
    return ( 
    <div className="card">
        <h2>{title}</h2>
        <div className="cardcontent">{children}</div>
    </div>
    );
};