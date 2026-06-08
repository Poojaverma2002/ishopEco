const sendCreate = (res, msg="category create succesfully", data = {}, meta = {})=>{
    return res.status(201).json(
        {
            success:true,
            msg,
            data,
            meta
        }
    );

};
 const sendSuccess = (res, msg = "Success", data = {}, meta = {})=>{
    return res.status(200).json(
        {
            success:true,
            msg,
            data,
            meta
        }
    )
 }

 const sendUpdate = (res, msg="Updated succesfulyy", data={})=>{
    return res.status(200).json({
        success:true,
        msg,
        data
    })

 }

//  delete
const sendDelete = (res, msg="deleted succesfully", data={})=>{
    return res.status(200).json({
        success:true,
        msg,
        data
    })
}

// fields are require
const sendFields = (res, msg="All fields are require")=>{
    return res.status(400).json(
        {
            success:false,
            msg
        }
    )
}
 
// not found
const sendNotFound = (res,msg="Data not found")=>{
    return res.status(404).json(
        {
            success:false,
            msg
        }
    )

}
// already exist
const sendAlreadyExist = (res,msg="Data AlreadyExist ")=>{
    return res.status(409).json(
        {
            success:false,
            msg
        }
    )

}
const sendError = (res,error)=>{
    console.log(error);
    return res.status(500).json({
        success:false,
        msg:"Internal Server Error",
        error:error?.message
    })
}

module.exports = {
    sendCreate,
    sendDelete,
    sendError,
    sendFields,
    sendNotFound,
    sendSuccess,
    sendUpdate,
    sendAlreadyExist
}