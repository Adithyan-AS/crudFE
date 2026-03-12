import { baseUrl } from "./BaseUrl";

export const allRecipies = async()=>{
    return await axiosConfig("get",`${baseUrl}/getAllRecipies,""`)
}