import Layout from "../../../Layouts/Layout";
import { useDispatch, useSelector } from "react-redux";
import { setDetails, setSeekerInfo } from "../../../Redux/Slice/signupSlice";
import SeekerForm from "../../../components/SeekerForm";
import axios from "axios";
import { useState } from "react";
import { setSeekerDetail } from "../../../Redux/Slice/userDetailSlice";
import { useNavigate } from "react-router-dom";

function SignUpSeeker() {
  const dispatch = useDispatch();
  const statedata = useSelector((state) => state.signup);
  const [data,setData]=useState({});

  const navigate=useNavigate();

  const handleFinish =async (formData) => {

    try{
      const token=localStorage.getItem("accessToken");
       console.log(token);
       axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        const data = new FormData();
           data.append("headline", formData.headline);
           data.append("about", formData.about);
           data.append("address",formData.address)
           data.append("city", formData.city);
           data.append("phone", formData.phone);
           data.append("country", formData.country);
           data.append("skills", JSON.stringify(formData.skills));
           data.append("education", JSON.stringify(formData.education));
           data.append("experience", JSON.stringify(formData.experience));
           data.append("SocialLinks", JSON.stringify(formData.socialLinks));
            data.append("cv", formData.cv.file);
          
    for (let [key, value] of data.entries()) {
  console.log(key, value);
}

       const response=await axios.post("http://localhost:4321/api/auth/seekerUpdate",data);
        if(response.status=200){
          dispatch(setSeekerDetail(response.data.seeker));
          setData(response.data.seeker);
          console.log("Seeker Updated",response.data.seeker)
          navigate("/signin");
        }else{
          console.log("error",response.status);
        }
    }catch(err){
      console.log(err);
    }
 dispatch(setDetails({ ...statedata.details }));
    dispatch(
      setSeekerInfo({
        headline: formData.headline,
        city: formData.city,
        address: formData.address,
        about: formData.about,
        phone: formData.phone,
        country: formData.country,
        skills: formData.skills,
        education: formData.education,
        experience: formData.experience,
        socialLinks: formData.socialLinks,
        cv: formData.cv.name,
      })
    );
    console.log(formData)
  };

  return (
    <Layout rightImage="/login.svg">
      <div className="w-full min-h-screen flex flex-col bg-[#faf4ff] p-4 md:p-8 overflow-y-auto">
        <SeekerForm
          initialData={{ s: statedata.seekerInfo, d: statedata.details }}
          onFinish={handleFinish}
          backButtonPath="/signupdetail"   
          backButtonLabel="Back"
          // finishButtonPath="/Homepage"       
          finishButtonLabel="Finish"
        />
      </div>
    </Layout>
  );
}

export default SignUpSeeker;







