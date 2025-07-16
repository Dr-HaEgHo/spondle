import { countries, countryList } from "@/constants/data";
import * as yup from "yup";

const passwordRules = /^(?=.*\d)(?=.*[a-z]).{5,}$/;

export const signupSchema = yup.object().shape({
  firstname: yup.string().required("Required"),
  lastname: yup.string().required("Required"),
  location: yup
    .string()
    .test(
      "is-valid-country",
      "Event country must be a valid country",
      (value) => countryList.includes(value as string) // Check if the value exists in the countries array
    )
    .required("Required"),
  email: yup.string().email("Please enter a valid email").required("Required"),
  // age: yup.string().required("Required"),
  password: yup
    .string()
    .min(8)
    .matches(passwordRules, {
      message:
        "Passwords must contain atleast one lowercase letter and one number",
    })
    .required("Required"),
  // confirmPassword: yup
  //     .string()
  //     .oneOf([yup.ref('password'), undefined], "Passwords must match")
  //     .required("Required")
});

export const profileSchema = yup.object().shape({
  firstname: yup.string().required("Required"),
  lastname: yup.string().required("Required"),
  country: yup.string().required("Required"),
  // email: yup.string().email("Please enter a valid email").required("Required"),
  // phone: yup.string().required("Required")
});

export const familySchema = yup.object().shape({
  famailyname: yup.string().required("Required"),
  email: yup.string().email("Please enter a valid email").required("Required"),
  phone: yup.string().required("Required")
});

export const resetPasswordSchema = yup.object().shape({
  password: yup
    .string()
    .min(8)
    .matches(passwordRules, {
      message:
        "Passwords must contain atleast one lowercase letter and one number",
    })
    .required("Required"),
  confirmPassword: yup
      .string()
      .oneOf([yup.ref('password'), undefined], "Passwords must match")
      .required("Required")
});

export const changePasswordSchema = yup.object().shape({
  oldPassword: yup
    .string()
    .min(8, "must be atleast 8 characters")
    .matches(passwordRules, {
      message:
        "Passwords must contain atleast one lowercase letter and one number",
    })
    .required("Required"),
newPassword: yup
    .string()
    .min(8, "must be atleast 8 characters")
    .matches(passwordRules, {
      message:
        "Passwords must contain atleast one lowercase letter and one number",
    })
    .required("Required"),
  confirmNewPassword: yup
      .string()
      .oneOf([yup.ref('newPassword'), undefined], "Passwords must match")
      .required("Required")
});

export const loginSchema = yup.object().shape({
  email: yup.string().email("Please enter a valid email").required("Required"),
  password: yup
    .string()
    .min(8)
    .matches(passwordRules, {
      message:
        "Passwords must contain atleast one lowercase letter and one number",
    })
    .required("Required"),
});

export const familyNameSchema = yup.object().shape({
  name: yup.string().required("Required"),
});

export const emailSchema = yup.object().shape({
  email: yup.string().email("Please enter a valid email").required("Required"),
});

export const inviteFamilySchema = yup.object().shape({
  firstName: yup.string().required("Required"),
  lastName: yup.string().required("Required"),
  email: yup.string().email("Please enter a valid email").required("Required")
});