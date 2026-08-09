export default function MsgBox({name, color}) {
    let styles = {
        color: color
    }
    return (
        <>
        {/* <h1 style={styles}> Hello,{name} </h1> */}
        <h1 style={styles={color: color}}> Hello,{name} </h1>
        </>
    )
}