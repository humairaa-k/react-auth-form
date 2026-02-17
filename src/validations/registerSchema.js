import * as yup from "yup";    

export const registerSchema = yup.object({
    fullName: yup.string().min(3, "Minimum 3 characters").required("Full name is required"),

    email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email"),
    
    password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters.")
    .matches(/\d/,"Password must include at least 1 number"),
    
    confirmPassword: yup
    .string()
    .required("Confirm password is required")
    .oneOf([yup.ref("password")], "Password do not match."),

    terms: yup
    .boolean()
    .oneOf([true], "You must accept the terms and conditions")
    
});