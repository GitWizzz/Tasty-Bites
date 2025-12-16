import React,{useState} from "react";
import {auth,googleProvider} from "../../firebase/config";
import {createUserWithEmailAndPassword,signInWithPopup} from "firebase/auth";
import {Link,useNavigate} from "react-router-dom";
import {toast} from "react-toastify";
import {motion} from "framer-motion";

const Signup=()=>{
  const navigate=useNavigate();
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const [formData,setFormData]=useState({
    fullName:"",
    email:"",
    password:"",
    confirmPassword:""
  });

  const handleChange=e=>setFormData({...formData,[e.target.name]:e.target.value});

  const handleSubmit=async e=>{
    e.preventDefault();
    setError("");
    if(formData.password!==formData.confirmPassword){
      setError("Passwords do not match");
      return;
    }
    try{
      setLoading(true);
      await createUserWithEmailAndPassword(auth,formData.email,formData.password);
      toast.success("Account created successfully 🎉");
      navigate("/");
    }catch(err){
      setError(err.code==="auth/email-already-in-use"?"Email already in use":err.message);
      toast.error("Signup failed");
    }finally{
      setLoading(false);
    }
  };

  const handleGoogleSignup=async()=>{
    try{
      setLoading(true);
      await signInWithPopup(auth,googleProvider);
      toast.success("Signed in with Google 🎉");
      navigate("/");
    }catch(err){
      toast.error(err.code==="auth/popup-closed-by-user"?"Popup closed":"Google sign-in failed");
    }finally{
      setLoading(false);
    }
  };

  return(
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-white px-4">
      <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-4">Create Account</h2>

        {error&&<p className="text-red-500 text-sm text-center mb-3">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input name="fullName" placeholder="Full name" required className="w-full p-2 border rounded-lg" onChange={handleChange}/>
          <input name="email" type="email" placeholder="Email" required className="w-full p-2 border rounded-lg" onChange={handleChange}/>
          <input name="password" type="password" placeholder="Password" required className="w-full p-2 border rounded-lg" onChange={handleChange}/>
          <input name="confirmPassword" type="password" placeholder="Confirm password" required className="w-full p-2 border rounded-lg" onChange={handleChange}/>

          <button disabled={loading} className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg">
            {loading?"Creating...":"Create account"}
          </button>
        </form>

        <div className="my-4 text-center text-sm text-gray-500">or</div>

        <button onClick={handleGoogleSignup} disabled={loading} className="w-full flex items-center justify-center gap-2 border py-2 rounded-lg">
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-4 h-4"/>
          Sign up with Google
        </button>

        <p className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-orange-600 font-medium">Login</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
