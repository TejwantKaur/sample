import Price from './Price'

export default function Product({title}){
    return (
        <div style={{ border : "2px solid black" , marginBottom: "20px" }}>
            <h4>{title}</h4>
            <p>Description</p>
            <Price/>
        </div>
    );
}