import { Button } from "@/components/ui/Button";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { router, Stack } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { ScrollView, StyleSheet, useColorScheme, View } from "react-native";
import { GlobalContext } from "@/context/context";
import { Colors } from "@/constants/Colors";
import { useAuthStore } from "@/store/auth";
import { useFormik } from "formik";
import { changePasswordSchema } from "@/schemas";
import { changePassword } from "@/constants/profileService";
import Toast from "react-native-toast-message";
import { useGoBack } from "@/hooks/useGoBack";

const ChangePassword = () => {
  const colorScheme = useColorScheme();

  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const { goBack } = useGoBack();

  const onSubmit = async () => {
    setLoading(true);
    const payload = {
      currentPassword: values.oldPassword,
      newPassword: values.newPassword,
    }
    try{
      const res = await changePassword(payload);
      if(res){
        console.log("CHANGE PASSWORD SUCCESS:::::::", res)
        Toast.show({
          type: "success",
          text1: "Password Changed",
        })
      }
      setLoading(false);
      setValues({
        oldPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      })
    }
    catch(err: any){

      console.log("CHANGE PASSWORD ERROR:::::::", err)
      Toast.show({
        type: "error",
        text1: "An error occured",
        text2: err.message
      })
      setLoading(false);
    }
  };

  const { values, errors, touched, handleBlur, handleChange, handleSubmit, setValues } =
    useFormik({
      initialValues: {
        oldPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      },
      validationSchema: changePasswordSchema,
      onSubmit,
    });

  useEffect(() => {
    if (
      values.oldPassword !== "" &&
      values.newPassword !== "" &&
      values.confirmNewPassword !== "" &&
      !errors.oldPassword &&
      !errors.newPassword &&
      !errors.confirmNewPassword
    ) {
      setFormButtonDisabled(true);
    } else if (loading === true) {
      setFormButtonDisabled(true);
    } else {
      setFormButtonDisabled(false);
    }
    console.log("values", values);
  }, [values, errors, loading]);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerShadowVisible: true,
          headerTitleAlign: "left",
        }}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        style={styles.safeContainer}
        contentContainerStyle={{
          gap: 10,
        }}
      >
        <PasswordInput
          id="oldPassword"
          value={values.oldPassword}
          onChangeText={handleChange("oldPassword")}
          touched={touched.oldPassword as boolean}
          error={errors.oldPassword as string}
          onBlur={handleBlur}
          label="Current Password"
          placeholder="************"
          // style={styles.input}
        />
        <PasswordInput
          id="newPassword"
          value={values.newPassword}
          onChangeText={handleChange("newPassword")}
          touched={touched.newPassword as boolean}
          error={errors.newPassword as string}
          onBlur={handleBlur}
          label="New Password"
          placeholder="************"
        />
        <PasswordInput
          id="confirmNewPassword"
          value={values.confirmNewPassword}
          onChangeText={handleChange("confirmNewPassword")}
          touched={touched.confirmNewPassword as boolean}
          error={errors.confirmNewPassword as string}
          onBlur={handleBlur}
          label="Reenter New Password"
          placeholder="************"
        />
      </ScrollView>

      <View style={styles.buttons}>
        <Button
          title={loading ? "Saving" : "Save Changes"}
          disabled={!formButtonDisabled}
          onPress={() => {handleSubmit()}}
          fullWidth={false}
          variant="primary"
          buttonStyle={{
            width: "48%",
            paddingHorizontal: 0
          }}
        />
        <Button
          title="Cancel"
          onPress={() => {router.back()}}
          fullWidth={false}
          variant="outline"
          buttonStyle={{
            width: "48%",
          }}
        />
      </View>
    </>
  );
};

export default ChangePassword;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 18,
    backgroundColor: Colors["light"].background,
    gap: 28,
  },
  container: {
    flex: 1,
  },
  names: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  flatContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 0,
    marginTop: 0,
    width: "100%",
    // backgroundColor: "brown",
  },
  seeAll: {
    color: "#6B7280",
    backgroundColor: "orange",
    width: 100,
    textAlign: "right",
  },
  item: {
    margin: 8,
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  text: {
    fontWeight: "600",
    fontSize: 16,
  },
  input: {
    // paddingVertical: 0,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: Colors["light"].background,
    paddingTop: 20,
    paddingBottom: 40,
  },
});
