//  defualt export


 export default function Nav(props){
    props.getData("value","dice")
return ( 
        // <h4> Navbar</h4>
        <div>
            hello ,{props.name}
        </div>
)
}

export default function Nav(){
    return (
        <div>
            <button> </button>
          
        </div>
    )
}

 //modular export


export function Button(){
    return(
        <button> click here </button>
)
}