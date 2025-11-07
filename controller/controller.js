import contactcollection from "../model/model.js";

export const post = async (Reg,res) =>{
    try{
    const data = new contactcollection(Reg,body);
    await data.save();
    res.status(201).json(data);
}
catch (err) { 
    res.status(400).josn({err: err.message})

}

}

