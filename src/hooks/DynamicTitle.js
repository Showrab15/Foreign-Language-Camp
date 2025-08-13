import { useEffect } from "react"

const dynamicTitle = (title) =>{
    useEffect(()=>{
        document.title = `${title} || Foreign Language Camp`
    },[title])
}
export default dynamicTitle