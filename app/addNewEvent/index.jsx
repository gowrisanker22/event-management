import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { db } from "../../config/FirebaseConfig";
import { collection, addDoc, doc, setDoc } from "firebase/firestore";
import { Picker } from "@react-native-picker/picker";
import { getAuth } from "firebase/auth";
import Ionicons from "@expo/vector-icons/Ionicons";
import { uploadImageToCloudinary } from "../../Shared/cloudinaryUpload";

export default function MultiStepForm() {
  const categoryOptions = [
    "Technical",
    "Cultural",
    "Sports",
    "Literary",
    "Management",
    "Social",
    "Fun",
    "Others",
  ];
  const departments = [
    "All",
    "Arts and Science",
    "Engineering and Technology",
    "Medical",
    "Law",
    "Management",
    "Polytechnic",
    "Agricultural",
    "Architecture",
    "Fashion & Design",
  ];

  const [step, setStep] = useState(1);
  //step 1
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [organizer, setOrganizer] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  //step 2
  const [festName, setFestName] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  //step 3
  const [image, setImage] = useState(null);
  //step 4
  const [about, setAbout] = useState("");
  //step 5
  const [allEvents, setAllEvents] = useState("");
  const [certificates, setCertificates] = useState("");
  const [colleges, setColleges] = useState("");
  //step 6
  const [eventMode, setEventMode] = useState("");
  const [ticketType, setTicketType] = useState("");
  const [amount, setAmount] = useState("");
  //step 7
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());
  const [showStartDate, setShowStartDate] = useState(false);
  const [showEndDate, setShowEndDate] = useState(false);
  const [showStartTime, setShowStartTime] = useState(false);
  const [showEndTime, setShowEndTime] = useState(false);
  //step 8
  const [registrations, setRegistrations] = useState("");
  const [maps, setmaps] = useState("");
  const [locations, setLocations] = useState("");
  const [websites, setWebsites] = useState("");
  const [deadlines, setDeadlines] = useState("");
  //step 9
  const [emailOne, setEmailOne] = useState("");
  const [conOne, setConOne] = useState("");
  const [conTwo, setConTwo] = useState("");
  const [conThree, setConThree] = useState("");

  const auth = getAuth();
  const id = new Date().getTime().toString();
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const toggleColleges = (department) => {
    setColleges((prevColleges) =>
      prevColleges.includes(department)
        ? prevColleges.filter((item) => item !== department)
        : [...prevColleges, department]
    );
  };

  // Image Picker function to pick and upload image
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 5],
      quality: 1,
    });

    if (!result.canceled) {
      setLoading(true);
      try {
        const imageUri = result.assets[0].uri;
        const uploadedUrl = await uploadImageToCloudinary(imageUri);
        setImage(uploadedUrl);
      } catch (error) {
        console.error("Cloudinary upload failed:", error);
        alert("Image upload failed. Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  const formatDate = (date) => {
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const formatTime = (time) => {
    if (!time || !(time instanceof Date)) {
      console.error("Invalid time value:", time);
      return "Invalid Time";
    }

    let hours = time.getHours();
    let minutes = time.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
  };

  const onSubmit = async () => {
    try {
      setIsLoading(true); // Start loading

      const user = auth.currentUser;
      if (!user) {
        alert("User not logged in!");
        setIsLoading(false);
        return;
      }

      const eventData = {
        id,
        userEmail: user.email,
        // Step 1
        name,
        email,
        mobile,
        organizer,
        address,
        city,
        state,
        pincode,
        // Step 2
        festName,
        selectedCategories,
        // Step 3
        image,
        // Step 4
        about,
        // Step 5
        allEvents,
        colleges,
        certificates,
        // Step 6
        eventMode,
        ticketType,
        // Step 7
        startDate: formatDate(startDate),
        endDate: formatDate(endDate),
        startTime: formatTime(startTime),
        endTime: formatTime(endTime),
        // Step 8
        registrations,
        maps,
        locations,
        websites,
        deadlines,
        // Step 9
        emailOne,
        conOne,
        conTwo,
        conThree,
      };

      if (ticketType === "Paid") {
        console.log("Amount entered:", amount);
        if (!amount || amount.toString().trim() === "") {
          alert("Please enter an amount for a paid event.");
          setIsLoading(false);
          return;
        }
        eventData.amount = amount;
      }

      await addDoc(collection(db, "events"), eventData);
      alert("Event saved successfully!");

      // Reset form fields
      setName("");
      setEmail("");
      setMobile("");
      setOrganizer("");
      setAddress("");
      setCity("");
      setState("");
      setPincode("");
      setFestName("");
      setSelectedCategories("");
      setImage(null);
      setAbout("");
      setAllEvents("");
      setColleges("");
      setCertificates("");
      setEventMode("");
      setTicketType("");
      setAmount("");
      setStartDate(null);
      setEndDate(null);
      setStartTime(null);
      setEndTime(null);
      setRegistrations("");
      setmaps("");
      setLocations("");
      setWebsites("");
      setDeadlines("");
      setEmailOne("");
      setConOne("");
      setConTwo("");
      setConThree("");

      setStep(1);
    } catch (error) {
      console.error("Error saving event:", error);
      alert("Error saving event: " + error.message);
    } finally {
      setIsLoading(false); // Stop loading
    }
  };

  const nextStep = () => {
    if (
      step === 1 &&
      (!name.trim() ||
        !email.trim() ||
        !mobile.trim() ||
        !organizer.trim() ||
        !address.trim() ||
        !city.trim() ||
        !state.trim() ||
        !pincode.trim())
    ) {
      alert("Please fill in all fields");
      return;
    }

    if (step === 2 && (!festName.trim() || selectedCategories.length === 0)) {
      alert("Please fill in all fields.");
      return;
    }

    if (step === 3 && !image) {
      alert("Please select an image");
      return;
    }

    if (step === 4 && !about.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    if (
      step === 5 &&
      (!allEvents.trim() || !colleges.length === 0 || !certificates.trim())
    ) {
      alert("Please fill in all fields");
      return;
    }

    if (step === 6 && (!eventMode.trim() || !ticketType.trim())) {
      alert("Please fill in all fields.");
      return;
    }
    if (step === 6 && ticketType === "Paid" && !amount.trim()) {
      alert("Please fill in all payment details.");
      return;
    }

    if (
      step === 8 &&
      (!registrations.trim() ||
        !maps.trim() ||
        !locations.trim() ||
        !deadlines.trim())
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (
      step === 9 &&
      (!emailOne.trim() || !conOne.trim() || !conTwo.trim() || !conThree.trim())
    ) {
      alert("Please fill in all fields.");
      return;
    }

    setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  return (
    <View style={styles.container}>
      {step === 1 && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Step 1: Your Details</Text>
          <Text style={styles.subheading}>Your Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Your Name"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.subheading}>Your Email *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Your Email"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.subheading}>Your Mobile number *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Your Mobile No"
            value={mobile}
            onChangeText={setMobile}
          />

          <Text style={styles.subheading}>Organizer *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Institution or Organization name"
            value={organizer}
            onChangeText={setOrganizer}
          />

          <Text style={styles.subheading}>Address *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Address"
            value={address}
            onChangeText={setAddress}
          />

          <Text style={styles.subheading}>City *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter City"
            value={city}
            onChangeText={setCity}
          />

          <View style={{ flexDirection: "row", gap: "20" }}>
            <View>
              <Text style={styles.subheading}>State *</Text>
              <TextInput
                style={styles.rowinput}
                placeholder="Enter State"
                value={state}
                onChangeText={setState}
              />
            </View>

            <View>
              <Text style={styles.subheading}>Pincode *</Text>
              <TextInput
                style={styles.rowinput}
                placeholder="Enter pincode"
                value={pincode}
                onChangeText={setPincode}
              />
            </View>
          </View>
        </ScrollView>
      )}

      {step === 2 && (
        <View>
          <Text style={styles.title}>Step 2: Fest Name and Category</Text>
          <Text style={styles.subheading}>Fest Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Fest Name"
            value={festName}
            onChangeText={setFestName}
          />
          <Text style={styles.subheading}>Event Category *</Text>

          <View style={styles.pickerCard}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {categoryOptions.map((category) => (
                <TouchableOpacity
                  key={category}
                  onPress={() => toggleCategory(category)}
                  style={[
                    styles.categoryButton,
                    selectedCategories.includes(category) &&
                      styles.selectedCategoryButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      selectedCategories.includes(category) &&
                        styles.selectedCategoryText,
                    ]}
                  >
                    {category}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      )}

      {step === 3 && (
        <View>
          <Text style={styles.title}>Step 3: Upload Event Image or poster</Text>

          <TouchableOpacity
            style={[styles.imagePicker, loading && { opacity: 0.7 }]}
            onPress={pickImage}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Pick an Image</Text>
            )}
          </TouchableOpacity>
          <View style={styles.imageContainer}>
            <Image
              source={
                image
                  ? { uri: image }
                  : require("../../assets/images/placeholder.jpg")
              }
              style={styles.image}
            />
          </View>
        </View>
      )}

      {step === 4 && (
        <View>
          <Text style={styles.title}>Step 4: About the Fest</Text>
          <Text style={styles.subheading}>About *</Text>
          <TextInput
            textAlignVertical="top"
            numberOfLines={15}
            multiline={true}
            style={[styles.input, { height: 200 }]}
            placeholder="Enter About the Fest"
            value={about}
            onChangeText={setAbout}
          />
        </View>
      )}

      {step === 5 && (
        <View>
          <Text style={styles.title}>Step 5: Fest events</Text>
          <Text style={styles.subheading}>List all Events *</Text>
          <TextInput
            textAlignVertical="top"
            numberOfLines={15}
            multiline={true}
            style={[styles.input, { height: 200 }]}
            placeholder="Ex: Technical events: coding, debugging, ..."
            value={allEvents}
            onChangeText={setAllEvents}
          />
          <Text style={styles.subheading}>
            Select Your Preferred College Type *
          </Text>
          <View style={styles.pickerCard}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {departments.map((department) => (
                <TouchableOpacity
                  key={department}
                  onPress={() => toggleColleges(department)}
                  style={[
                    styles.categoryButton,
                    colleges.includes(department) &&
                      styles.selectedCategoryButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      colleges.includes(department) &&
                        styles.selectedCategoryText,
                    ]}
                  >
                    {department}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View>
            <Text style={styles.subheading}>Is certificate provided ? *</Text>
            <View style={styles.cardPicker}>
              <Picker
                selectedValue={certificates}
                onValueChange={(itemValue) => setCertificates(itemValue)}
              >
                <Picker.Item label="Select Option" value="" enabled={false} />
                <Picker.Item
                  label="Only for Winners"
                  value="Only for Winners"
                />
                <Picker.Item
                  label="For all participants"
                  value="For all participants"
                />
                <Picker.Item label="Not provided" value="Not provided" />
              </Picker>
            </View>
          </View>
        </View>
      )}

      {step === 6 && (
        <View>
          <Text style={styles.title}>Step 6: Event Mode and Type</Text>

          <View>
            <Text style={styles.subheading}>Event Mode *</Text>
            <View style={styles.cardPicker}>
              <Picker
                selectedValue={eventMode}
                onValueChange={(itemValue) => setEventMode(itemValue)}
              >
                <Picker.Item label="Select Mode" value="" enabled={false} />
                <Picker.Item label="Online" value="Online" />
                <Picker.Item label="Offline" value="Offline" />
                <Picker.Item
                  label="Online and Offline"
                  value="Online and Offline"
                />
              </Picker>
            </View>
          </View>

          <View>
            <Text style={styles.subheading}>Ticket Type *</Text>
            <View style={styles.cardPicker}>
              <Picker
                selectedValue={ticketType}
                onValueChange={(itemValue) => setTicketType(itemValue)}
              >
                <Picker.Item label="Select Type" value="" enabled={false} />
                <Picker.Item label="Paid" value="Paid" />
                <Picker.Item label="Free" value="Free" />
              </Picker>
            </View>

            {ticketType === "Paid" && (
              <View>
                <Text style={styles.subheading}>Amount *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter Amount"
                  keyboardType="numeric"
                  value={amount}
                  onChangeText={(value) => setAmount(value)}
                />
              </View>
            )}
          </View>
        </View>
      )}

      {step === 7 && (
        <View>
          <Text style={styles.title}>Step 7: Event Date & Time</Text>

          {/* Start Date and Time */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View>
              <Text style={styles.subheading}>Start Date *</Text>
              <View style={styles.rowArrange}>
                <TouchableOpacity
                  onPress={() => setShowStartDate(true)}
                  style={styles.pickerContainer}
                >
                  <Ionicons name="calendar-sharp" style={styles.icon} />
                </TouchableOpacity>
                {showStartDate && (
                  <DateTimePicker
                    value={startDate || new Date()}
                    mode="date"
                    display="default"
                    onChange={(event, selectedDate) => {
                      setShowStartDate(false);
                      if (selectedDate) setStartDate(selectedDate);
                    }}
                  />
                )}
                <Text style={styles.date}>
                  {startDate ? formatDate(startDate) : "Select Date"}
                </Text>
              </View>
            </View>

            <View>
              <Text style={styles.subheading}>Start Time *</Text>
              <View style={styles.rowArrange}>
                <TouchableOpacity
                  onPress={() => setShowStartTime(true)}
                  style={styles.pickerContainer}
                >
                  <Ionicons name="time-sharp" style={styles.icon} />
                </TouchableOpacity>
                {showStartTime && (
                  <DateTimePicker
                    value={startTime || new Date()}
                    mode="time"
                    display="default"
                    onChange={(event, selectedTime) => {
                      setShowStartTime(false);
                      if (selectedTime) setStartTime(selectedTime);
                    }}
                  />
                )}
                <Text style={styles.date}>
                  {startTime ? formatTime(startTime) : "Select Time"}
                </Text>
              </View>
            </View>
          </View>

          {/* End Date and Time */}
          <View
            style={{
              marginTop: 70,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View>
              <Text style={styles.subheading}>End Date *</Text>
              <View style={styles.rowArrange}>
                <TouchableOpacity
                  onPress={() => setShowEndDate(true)}
                  style={styles.pickerContainer}
                >
                  <Ionicons name="calendar-sharp" style={styles.icon} />
                </TouchableOpacity>
                {showEndDate && (
                  <DateTimePicker
                    value={endDate || new Date()}
                    mode="date"
                    display="default"
                    onChange={(event, selectedDate) => {
                      setShowEndDate(false);
                      if (selectedDate) setEndDate(selectedDate);
                    }}
                  />
                )}
                <Text style={styles.date}>
                  {endDate ? formatDate(endDate) : "Select Date"}
                </Text>
              </View>
            </View>

            <View>
              <Text style={styles.subheading}>End Time *</Text>
              <View style={styles.rowArrange}>
                <TouchableOpacity
                  onPress={() => setShowEndTime(true)}
                  style={styles.pickerContainer}
                >
                  <Ionicons name="time-sharp" style={styles.icon} />
                </TouchableOpacity>
                {showEndTime && (
                  <DateTimePicker
                    value={endTime || new Date()}
                    mode="time"
                    display="default"
                    onChange={(event, selectedTime) => {
                      setShowEndTime(false);
                      if (selectedTime) setEndTime(selectedTime);
                    }}
                  />
                )}
                <Text style={styles.date}>
                  {endTime ? formatTime(endTime) : "Select Time"}
                </Text>
              </View>
            </View>
          </View>
        </View>
      )}

      {step === 8 && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Step 8: Links and deadline</Text>
          <Text style={styles.subheading}>Registration link *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Registration Link"
            value={registrations}
            onChangeText={setRegistrations}
          />

          <Text style={styles.subheading}>Location *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter maps link"
            value={maps}
            onChangeText={setmaps}
          />

          <TextInput
            style={styles.input}
            placeholder="Enter full address"
            value={locations}
            onChangeText={setLocations}
          />

          <Text style={styles.subheading}>Organizer Website</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Organizer website link"
            value={websites}
            onChangeText={setWebsites}
          />

          <Text style={styles.subheading}>Last date for Registartion *</Text>
          <TextInput
            style={[styles.input, { marginBottom: 70 }]}
            placeholder="Ex: DD/MM/YYYY"
            value={deadlines}
            onChangeText={setDeadlines}
          />
        </ScrollView>
      )}

      {step === 9 && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Step 9: Contact Details</Text>
          <Text style={styles.subheading}>Email *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter email to contact"
            value={emailOne}
            onChangeText={setEmailOne}
          />

          <Text style={styles.subheading}>Contact 1 *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: john: (+91) xxxxx xxxxx"
            value={conOne}
            onChangeText={setConOne}
          />

          <Text style={styles.subheading}>Contact 2</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: john: (+91) xxxxx xxxxx"
            value={conTwo}
            onChangeText={setConTwo}
          />

          <Text style={styles.subheading}>Conatct 3</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: john: (+91) xxxxx xxxxx"
            value={conThree}
            onChangeText={setConThree}
          />
        </ScrollView>
      )}

      <View
        style={[
          styles.buttonContainer,
          step === 1 ? styles.singleButtonContainer : null,
        ]}
      >
        {step > 1 && (
          <TouchableOpacity style={styles.button} onPress={prevStep}>
            <Text style={styles.buttonText}>Back</Text>
          </TouchableOpacity>
        )}
        {step < 9 ? (
          <TouchableOpacity style={styles.button} onPress={nextStep}>
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.button, isLoading && styles.disabledButton]}
            onPress={onSubmit}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Submit</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    marginTop: 10,
    fontSize: 24,
    fontFamily: "outfit-bold",
    marginBottom: 20,
  },
  imagePicker: {
    backgroundColor: "#007fff",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontFamily: "outfit-regular",
  },
  imageContainer: {
    marginTop: 20,
    width: "100%",
    height: "auto",
    aspectRatio: 4 / 5,
    objectFit: "cover",
  },
  logoContainer: {
    marginTop: 10,
    height: 100,
    width: 100,
    borderWidth: 1,
    borderRadius: 60,
  },
  logo: {
    width: "100%",
    height: "100%",
    alignSelf: "center",
    borderRadius: 60,
  },
  image: {
    width: "100%",
    height: "100%",
    alignSelf: "center",
    marginTop: 10,
    borderRadius: 10,
  },
  subheading: {
    marginTop: 15,
    fontFamily: "outfit-regular",
    fontSize: 16,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 14,
    paddingVertical: 18,
    borderRadius: 5,
    marginBottom: 10,
  },
  rowinput: {
    borderWidth: 1,
    width: 188,
    borderColor: "#ddd",
    padding: 14,
    paddingVertical: 18,
    borderRadius: 5,
    marginBottom: 70,
  },
  cardPicker: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    marginBottom: 20,
  },
  pickerContainer: {
    padding: 8,
    backgroundColor: "#007fff",
  },
  rowArrange: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    fontSize: 28,
    color: "#fff",
  },
  date: {
    borderWidth: 1,
    borderColor: "#007fff",
    width: 140,
    textAlign: "center",
    padding: 9,
    fontSize: 20,
    fontFamily: "outfit-medium",
  },
  buttonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fcfcfc",
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  singleButtonContainer: {
    justifyContent: "flex-end",
  },
  buttonCont: {
    padding: 12,
    alignItems: "center",
    backgroundColor: "#007fff",
    borderRadius: 6,
  },
  addnewtext: {
    fontSize: 16,
    fontFamily: "outfit-regular",
    color: "#fff",
  },
  removeButton: {
    marginTop: 20,
    padding: 12,
    alignItems: "center",
    backgroundColor: "#FE3638",
    borderRadius: 6,
  },
  pickerCard: {
    marginVertical: 10,
    paddingVertical: 5,
  },
  categoryButton: {
    padding: 16,
    marginRight: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#007AFF",
  },
  selectedCategoryButton: {
    backgroundColor: "#007FFF",
  },
  categoryText: {
    fontSize: 14,
    color: "#007FFF",
  },
  selectedCategoryText: {
    color: "#FFF",
  },
});
