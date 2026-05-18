// import React, { useState } from 'react';
// import {
//   Eye,
//   EyeOff,
//   User,
//   Mail,
//   Lock,
//   Phone,
//   MapPin,
//   Building,
//   Hash,
//   Shield,
// } from 'lucide-react';

// const ModernAuthForms = () => {
//   const [isLogin, setIsLogin] = useState(true);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     confirmPassword: '',
//     firstName: '',
//     lastName: '',
//     phone: '',
//     company: '',
//     streetAddress: '',
//     streetAddress2: '',
//     city: '',
//     state: '',
//     postalCode: '',
//     country: 'United States',
//     vatId: '',
//     rememberMe: false,
//     agreeToTerms: false,
//   });

//   const [errors, setErrors] = useState({});
//   const [isLoading, setIsLoading] = useState(false);

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value,
//     }));
//     if (errors[name]) {
//       setErrors((prev) => ({ ...prev, [name]: '' }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = 'Please enter a valid email';
//     }

//     if (!formData.password) {
//       newErrors.password = 'Password is required';
//     } else if (formData.password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }

//     if (!isLogin) {
//       if (!formData.firstName) newErrors.firstName = 'First name is required';
//       if (!formData.lastName) newErrors.lastName = 'Last name is required';
//       if (!formData.phone) newErrors.phone = 'Phone number is required';
//       if (!formData.streetAddress) newErrors.streetAddress = 'Street address is required';
//       if (!formData.city) newErrors.city = 'City is required';
//       if (!formData.state) newErrors.state = 'State is required';
//       if (!formData.postalCode) newErrors.postalCode = 'Postal code is required';
//       if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';

//       if (formData.password !== formData.confirmPassword) {
//         newErrors.confirmPassword = 'Passwords do not match';
//       }
//     }

//     return newErrors;
//   };

//   const handleSubmit = async () => {
//     const newErrors = validateForm();

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
//       const response = await fetch(endpoint, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         console.log('✅ Success:', data);
//         // Redirect or show success message here
//       } else {
//         setErrors({ submit: data.message || 'An error occurred' });
//       }
//     } catch (error) {
//       setErrors({ submit: 'Network error. Please try again.' });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSocialLogin = (provider) => {
//     console.log(`Logging in with ${provider}`);
//     // Implement OAuth or popup login logic here
//   };

//   return (
//     <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 p-4">
//       <div className="absolute inset-0 overflow-hidden">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-2000" />
//         <div className="absolute top-40 left-40 w-60 h-60 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-4000" />
//       </div>

//       <div className="relative w-full max-w-md">
//         <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
//           <div className="px-8 pt-8 pb-4 text-center">
//             <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-2xl flex items-center justify-center shadow-lg">
//               <User className="w-8 h-8 text-white" />
//             </div>
//             <h1 className="text-3xl font-bold text-white mb-2">
//               {isLogin ? 'Welcome Back' : 'Create Account'}
//             </h1>
//             <p className="text-indigo-200">
//               {isLogin ? 'Sign in to your account' : 'Join us and get started'}
//             </p>
//             <div className="flex bg-white/10 rounded-2xl p-1 mt-6 mb-4">
//               <button
//                 type="button"
//                 onClick={() => setIsLogin(true)}
//                 className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${isLogin ? 'bg-white text-indigo-600 shadow-lg' : 'text-white hover:bg-white/10'
//                   }`}
//               >
//                 Sign In
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setIsLogin(false)}
//                 className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${!isLogin ? 'bg-white text-indigo-600 shadow-lg' : 'text-white hover:bg-white/10'
//                   }`}
//               >
//                 Sign Up
//               </button>
//             </div>
//           </div>

//           {/* Social Login */}
//           <div className="px-8 mb-6">
//             <div className="space-y-3">
//               <button
//                 onClick={() => handleSocialLogin('facebook')}
//                 className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
//               >
//                 Facebook
//               </button>
//               <button
//                 onClick={() => handleSocialLogin('google')}
//                 className="w-full flex items-center justify-center px-4 py-3 bg-white text-gray-700 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
//               >
//                 Google
//               </button>
//             </div>
//             <div className="relative my-6">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-white/20" />
//               </div>
//               <div className="relative flex justify-center text-sm text-indigo-200 bg-transparent">
//                 <span className="px-4">or continue with email</span>
//               </div>
//             </div>
//           </div>

//           {/* Form Fields */}
//           <div className="px-8 pb-8 space-y-4">
//             {!isLogin && (
//               <>
//                 {/* First & Last Name */}
//                 <div className="flex gap-4">
//                   <input
//                     type="text"
//                     name="firstName"
//                     placeholder="First Name"
//                     value={formData.firstName}
//                     onChange={handleInputChange}
//                     className="flex-1 px-4 py-3 bg-white/10 text-white placeholder-indigo-300 border rounded-xl"
//                   />
//                 </div>
//                 <div className="flex gap-4">
//                   <input
//                     type="text"
//                     name="lastName"
//                     placeholder="Last Name"
//                     value={formData.lastName}
//                     onChange={handleInputChange}
//                     className="flex-1 px-4 py-3 bg-white/10 text-white placeholder-indigo-300 border rounded-xl"
//                   />
//                 </div>
//               </>
//             )}

//             {/* Email */}
//             <div className="relative">
//               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-300" />
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email Address"
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 className="w-full pl-12 pr-4 py-3 bg-white/10 text-white placeholder-indigo-300 border rounded-xl"
//               />
//               {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
//             </div>

//             {/* Password */}
//             <div className="relative">
//               <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-300" />
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleInputChange}
//                 className="w-full pl-12 pr-12 py-3 bg-white/10 text-white placeholder-indigo-300 border rounded-xl"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-300"
//               >
//                 {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//               </button>
//               {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
//             </div>

//             {/* Confirm Password */}
//             {!isLogin && (
//               <div className="relative">
//                 <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-300" />
//                 <input
//                   type={showConfirmPassword ? 'text' : 'password'}
//                   name="confirmPassword"
//                   placeholder="Confirm Password"
//                   value={formData.confirmPassword}
//                   onChange={handleInputChange}
//                   className="w-full pl-12 pr-12 py-3 bg-white/10 text-white placeholder-indigo-300 border rounded-xl"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-300"
//                 >
//                   {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                 </button>
//                 {errors.confirmPassword && (
//                   <p className="text-red-400 text-xs mt-1">{errors.confirmPassword}</p>
//                 )}
//               </div>
//             )}

//             {/* Terms / Remember */}
//             <div className="flex items-center">
//               <input
//                 type="checkbox"
//                 name={isLogin ? 'rememberMe' : 'agreeToTerms'}
//                 checked={isLogin ? formData.rememberMe : formData.agreeToTerms}
//                 onChange={handleInputChange}
//                 className="w-4 h-4 rounded mr-2"
//               />
//               <label className="text-indigo-200 text-sm">
//                 {isLogin ? 'Remember me' : 'I agree to the terms and conditions'}
//               </label>
//             </div>
//             {errors.agreeToTerms && <p className="text-red-400 text-xs">{errors.agreeToTerms}</p>}

//             {/* Submit Button */}
//             <button
//               type="button"
//               onClick={handleSubmit}
//               disabled={isLoading}
//               className="w-full py-3 rounded-xl text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
//             >
//               {isLoading ? (isLogin ? 'Signing in...' : 'Creating account...') : isLogin ? 'Sign In' : 'Sign Up'}
//             </button>

//             {errors.submit && (
//               <p className="text-red-400 text-sm text-center mt-2">{errors.submit}</p>
//             )}

//             {/* Forgot Password */}
//             {isLogin && (
//               <div className="text-center mt-4">
//                 <a href="#" className="text-indigo-300 hover:text-white text-sm">
//                   Forgot your password?
//                 </a>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ModernAuthForms;
