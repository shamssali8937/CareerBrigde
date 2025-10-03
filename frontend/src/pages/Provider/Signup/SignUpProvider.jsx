import Layout from "../../../Layouts/Layout";
import ProviderForm from "../../../components/ProviderForm";
import { useDispatch } from "react-redux";
import { setProviderInfo } from "../../../Redux/Slice/signupSlice";

function SignUpProvider() {
  const dispatch = useDispatch();

  const handleFinish = (data) => {
    // 🔹 You can use this to update Redux (if needed again)
    dispatch(setProviderInfo(data));
    console.log("Final provider data:", data);
  };

  return (
    <Layout rightImage="/login.svg">
      <div className="w-full min-h-screen flex items-center justify-center bg-[#faf4ff] p-4 md:p-8">
        <div className="w-full max-w-4xl">
          <ProviderForm
            backPath="/signupdetail"
            finishPath="/providerpage"
            backLabel="Back"
            finishLabel="Finish"
            onFinish={handleFinish}
          />
        </div>
      </div>
    </Layout>
  );
}

export default SignUpProvider;
