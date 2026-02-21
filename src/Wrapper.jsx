function Wrapper({children,color="red"}){
    return(
        <div style={{color:color,border:"5px solid red",margin:"10px"}}>
            {children}
        </div>
    )
}

export default Wrapper;