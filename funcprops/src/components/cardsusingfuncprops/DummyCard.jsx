let DummyCard=({src,title})=>{
    return<>
    <img src={src} alt={title} style={{width:"150px"}}/>
    <h1> Title:{title}</h1>
    </>
}
export default DummyCard