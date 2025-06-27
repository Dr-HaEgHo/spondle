import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Entypo } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { useContext, useEffect, useState } from "react";
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { familyMembers, partnerPrompts } from "@/constants/data";
import { chat, GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import { Colors } from "@/constants/Colors";
import { Dropdown } from "@/components/ui/DropDownInput";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { router } from "expo-router";
import { inviteFamilySchema } from "@/schemas";
import { useFormik } from "formik";
import { addFamilyRole, getFamilyRoles, inviteFamilyMember } from "@/constants/profileService";
import Toast from "react-native-toast-message";
import { useAuthStore } from "@/store/auth";
import { ThemedText } from "@/components/ThemedText";

const InviteFamily = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setTopics, seeHeader } =
    useContext(GlobalContext);
  const {userProfile} = useAuthStore()

  const [idSelector, setSelector] = useState("");
  const [member, setMember] = useState("");
  const [roles, setRoles] = useState<any[] | null>(null);
  const [roleId, setRoleId] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [roleButtonDisabled, setRoleButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [roleLoad, setRoleLoad] = useState<boolean>(false);
  const [addRoleLoad, setAddRoleLoad] = useState<boolean>(false);
  const [open, setOpen] = useState(false);

  const onSubmit = async() => {
    if(roleId === null)return
    console.log("JUST SOME ID SPICE", roleId)
    console.log("JUST SOME VALUED SPICE", values)
    const payload = {
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email.toLowerCase(),
      roleId
    }
    setLoading(true);
    try{
      const res = await inviteFamilyMember(payload, userProfile.familyId);
      console.log("FAMILY INVITE SUCCESSFUL:::::::", res)
      if(res){
        Toast.show({
          type: "success",
          text1: "Invite Sent",
        })
        setValues({
          firstName: "",
          lastName: "",
          email: ""
        })
        setRoleId(null);
        setMember("")
      }
      setLoading(false);
    }catch(err:any){
      console.log("FAMILY INVITE ERROR:::::::", err)
      
      setLoading(false);
      Toast.show({
        type: "error",
        text1: "An error occurred",
        text2: err.message
      })
    }
  };


  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setValues,
  } = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
    },
    validationSchema: inviteFamilySchema,
    onSubmit,
  });

  const fetchRoles = async () => {
    setRoleLoad(true);
    try {
      const res = await getFamilyRoles();
      console.log("ROLE FETCH SUCCESS::::::", res.roles);
      if(res){
        setRoles(res.roles.map((role:any) => ({
          ...role,
          label: role.name,
          value: role.id,
        })))
      }
      setRoleLoad(false);
    } catch (err: any) {
      console.log("ROLE FETCH ERROR::::::", err);
      setRoleLoad(false);
    }
  };

  const addNewRole = async () => {
    if(role === null) return;

    setAddRoleLoad(true);
    const payload = {
      name: role
    }
    try {
      const res = await addFamilyRole(payload);
      console.log("ROLE ADD SUCCESS::::::", res);
      if(res){
        fetchRoles();
        Toast.show({
          type: "success",
          text1: "Role added successfully"
        });
      };
      setOpen(false);
      setAddRoleLoad(false);
    } catch (err: any) {
      console.log("ROLE ADD ERROR::::::", err);
      setAddRoleLoad(false);
    };
  };

  useEffect(() => {
    if (
      values.firstName !== "" &&
      values.lastName !== "" &&
      values.email !== "" &&
      roleId !== "" &&
      !errors.firstName &&
      !errors.lastName &&
      !errors.email
    ) {
      setFormButtonDisabled(true);
    } else if (loading === true) {
      setFormButtonDisabled(true);
    } else {
      setFormButtonDisabled(false);
    }
    console.log("values", values, roleId);
  }, [values, errors, loading, roleId]);

  useEffect(() => {
    if (role !== null) {
      setRoleButtonDisabled(true);
    } else if (loading === true) {
      setRoleButtonDisabled(true);
    } else {
      setRoleButtonDisabled(false);
    }
    console.log("values", role);
  }, [role]);

  useEffect(() => {
    if (member === "other") { 
      setOpen(true);
    }
  }, [member]);

  useEffect(() => {
    fetchRoles();
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => router.push("/(dashboard)/profile/my-profile")}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <ThemedText style={{ fontSize: 14, fontWeight: 600, color: "black" }}>
                Invite Family Member
              </ThemedText>
            </View>
          ),
          headerTitleAlign: "left",
        }}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 4 }}
        style={styles.safeContainer}
      >
        <Input
          id="firstName"
          value={values.firstName}
          onChangeText={handleChange("firstName")}
          error={errors.firstName as string}
          onBlur={handleBlur}
          touched={touched.firstName as boolean}
          label="First Name"
          placeholder="Jossie"
        />

        <Input
          id="lastName"
          value={values.lastName}
          onChangeText={handleChange("lastName")}
          error={errors.lastName as string}
          onBlur={handleBlur}
          touched={touched.lastName as boolean}
          label="Last Name"
          placeholder="Joe"
        />

        <Input
          id="email"
          value={values.email}
          onChangeText={handleChange("email")}
          error={errors.email as string}
          onBlur={handleBlur}
          touched={touched.email as boolean}
          label="Email"
          placeholder="JossieJoe@gmail.com"
        />

        <Dropdown
          label="Family Member's role"
          options={roles}
          value={member}
          onSelect={setMember}
          setId={setRoleId}
          placeholder="Grandpa"
          setAddOpen={setOpen}
          ctaTitle="Add custom role"
        />

        <View style={styles.buttons}>
          <Button
            title={loading ? "Saving" : "Save Changes"}
            fullWidth={false}
            variant="primary"
            onPress={() => handleSubmit()}
            disabled={!formButtonDisabled}
            buttonStyle={{
              width: "48%",
              paddingHorizontal: 0
            }}
          />
          <Button
            title="Cancel"
            fullWidth={false}
            onPress={() => router.back()}
            variant="outline"
            buttonStyle={{
              width: "48%",
            }}
          />
        </View>
      </ScrollView>

      <NotificationModal
        title="Add custom family member role"
        // subtitle="Enable Push Notification"
        visible={open}
        onClose={() => setOpen(false)}
        onEnable={() => {
          setOpen(false);
          // handle permission logic here
        }}
        setClose={setOpen}
        actionStyles={{
          flexDirection: "column",
          paddingHorizontal: 18,
        }}
      >
        <View>
          <Input
            label="Family Member role"
            onChangeText={(value) => setRole(value)}
            labelStyle={{
              fontWeight: 500,
              fontSize: 12,
            }}
            containerStyle={{
              marginBottom: 26,
              marginTop: -6,
            }}
            placeholder=""
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Button
            title={addRoleLoad ? "Saving..." : "Save"}
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
              paddingHorizontal: 0
            }}
            disabled={!roleButtonDisabled}
            onPress={() => {
              addNewRole();
              // setOpen(false);
            }}
          />
          <Button
            title="Cancel"
            variant="outline"
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
            }}
            onPress={() => {
              setOpen(false);
              // router.push("/(auth)/signup/interest-topic");
            }}
          />
        </View>
      </NotificationModal>
    </>
  );
};

export default InviteFamily;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: Colors["light"].background,
    paddingBottom: 80,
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
  label: {
    marginTop: 8,
    color: "#333",
    fontSize: 14,
    fontWeight: "600",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: Colors["light"].background,
    paddingTop: 20,
    paddingBottom: 40,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    maxHeight: "60%",
    padding: 10,
  },
});
