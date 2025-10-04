import Layout from "../../../Layouts/Layout";
import { useDispatch, useSelector } from "react-redux";
import { setDetails, setSeekerInfo } from "../../../Redux/Slice/signupSlice";
import SeekerForm from "../../../components/SeekerForm";

function SignUpSeeker() {
  const dispatch = useDispatch();
  const statedata = useSelector((state) => state.signup);

  const handleFinish = (formData) => {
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
        cv: formData.cv,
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
           finishButtonPath="/Homepage"       
          finishButtonLabel="Finish"
        />
      </div>
    </Layout>
  );
}

export default SignUpSeeker;







