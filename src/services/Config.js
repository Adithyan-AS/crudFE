import axios from "axios";



let axiosConfig =async (reqbody,url,method)=>{
    let configObj = {
        method:"method",
        url:"url",
        data:"reqbody"
    }
    return await axios(configObj)
    .then((res)=>{
        return res
    }).catch((error)=>{
        console.log(error)
    })
}
export default axiosConfig