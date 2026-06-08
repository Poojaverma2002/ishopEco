import axios from "axios"

async function CategoryApi(query = {}){
  const dynamicFilter = new URLSearchParams();
  if(query.id) dynamicFilter.append("id", query.id)
  if(query.status) dynamicFilter.append("status", query.status);
  if(query.limit) dynamicFilter.append("limit", query.limit);
  if(query.is_home) dynamicFilter.append("is_home", query.is_home);
  try {
    const response =  await axios.get(`${process.env.NEXT_PUBLIC_API_URL}?${dynamicFilter.toString()}`)
    // console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);
    return await response.data
    
  } catch (error) {
      console.log("DATA:", error.response?.data)

    return [];
    
  }
}
async function getBrand(query = {}){
  const dynamicFilter = new URLSearchParams();
  if(query.id) dynamicFilter.append("id", query.id)
  if(query.status) dynamicFilter.append("status", query.status);
  if(query.limit) dynamicFilter.append("limit", query.limit);
  // if(query.is_home) dynamicFilter.append("is_home", query.is_home);

  try {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_BRAND_API_URL}?${dynamicFilter.toString()}`)
    // console.log(res);
    return res.data;

    
  } catch (error) {
      console.log("DATA:", error.response?.data)
    return []
    
  }
}

async function getColor(query = {}){
  const dynamicFilter = new URLSearchParams();
  if(query.id) dynamicFilter.append("id", query.id)
  if(query.status) dynamicFilter.append("status", query.status);
  if(query.limit) dynamicFilter.append("limit", query.limit);
  if(query.is_home) dynamicFilter.append("is_home", query.is_home);

  try {
    const res = await axios.get(` ${process.env.NEXT_PUBLIC_COLOR_API_URL}?${dynamicFilter.toString()}`)
    // console.log(res);
    return res.data;

    
  } catch (error) {
      console.log("DATA:", error.response?.data)
    return []
    
  }
}

async function getProduct(query = {}){
  // console.log(query,"frontejdkjerio")
  const dynamicFilter = new URLSearchParams();
  console.log(dynamicFilter.toString, "fromtd dyanmaic filer")
  if(query.id) dynamicFilter.append("id", query.id);
  if(query.status) dynamicFilter.append("status", query.status);
  if(query.category_slug) dynamicFilter.append("category_slug",query.category_slug)
  if(query.limit) dynamicFilter.append("limit", query.limit);
  if(query.is_best) dynamicFilter.append("is_best", query.is_best);
  try {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_PRODUCT_API_URL}?${dynamicFilter.toString()}`)
    // console.log(res);
    return response.data;

    
  } catch (error) {
      console.log("DATA:", error.response?.data)
    return []
    
  }
}
export {CategoryApi,getBrand,getColor,getProduct}