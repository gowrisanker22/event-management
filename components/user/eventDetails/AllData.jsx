import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Linking,
  Modal,
} from "react-native";
import React, { useState, useEffect, useRef } from "react";
import AddfavIcon from "./AddfavIcon";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export default function AllTopInfo({ event }) {
  const [showFullText, setShowFullText] = useState(false);
  const [isTextOverflow, setIsTextOverflow] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const textRef = useRef(null);
  const [textHeight, setTextHeight] = useState(0);

  const lineHeight = 22;

  useEffect(() => {
    if (textHeight > lineHeight * 4) {
      setIsTextOverflow(true);
    } else {
      setIsTextOverflow(false);
    }
  }, [textHeight]);

  const handleTextLayout = (event) => {
    const { height } = event.nativeEvent.layout;
    setTextHeight(height);
  };

  const registration = () => {
    Linking.openURL(event?.registrations);
  };

  const mapLink = () => {
    Linking.openURL(event?.maps);
  };

  const website = () => {
    Linking.openURL(event?.websites);
  };

  const email = () => {
    const emailUrl = `mailto:${event?.emailOne}`;
    Linking.openURL(emailUrl);
  };

  return (
    <View>
      <ScrollView>
        {/* poster or image */}
        <View>
          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <View style={styles.imagePlacer}>
              <Image source={{ uri: event?.image }} style={styles.image} />
            </View>
          </TouchableOpacity>

          <Modal visible={modalVisible} transparent={true}>
            <View style={styles.modalContainer}>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Image
                  source={{ uri: event?.image }}
                  style={styles.fullImage}
                />
              </TouchableOpacity>
            </View>
          </Modal>
        </View>

        <View style={styles.textConatiner}>
          <View style={styles.row}>
            <View>
              {/* fest Name */}
              <Text style={styles.title}>{event?.festName}</Text>

              {/* date and time */}
              <View style={styles.dateAndTime}>
                <Text style={styles.date}>{event?.startDate}</Text>
                <Entypo name="dot-single" size={24} color="#007fff" />
                <Text style={styles.date}>{event?.startTime}</Text>
              </View>
            </View>
            {/* heart icon */}
            <AddfavIcon event={event} />
          </View>

          <View style={styles.cont}>
            <View style={styles.rowArrange}>
              <Ionicons name="book-sharp" style={styles.icons} />
              <Text style={styles.text}>{event?.eventMode}</Text>
            </View>

            <View style={styles.rowArrange}>
              <Ionicons name="cash-sharp" style={styles.icons} />
              <Text style={styles.text}>
                {Number(event?.amount) > 0 ? `Rs. ${event?.amount}` : "Free"}
              </Text>
            </View>

            <View style={styles.rowArrange}>
              <MaterialIcons name="category" style={styles.icons} />
              <Text style={styles.text}>{event?.selectedCategories}</Text>
            </View>
          </View>
          <View style={styles.widths}></View>

          <View>
            <Text style={styles.subheading}>About</Text>
            <Text
              ref={textRef}
              style={styles.about}
              numberOfLines={showFullText ? undefined : 4}
              ellipsizeMode="tail"
              onLayout={handleTextLayout}
            >
              {event?.about}
            </Text>

            {isTextOverflow && (
              <TouchableOpacity onPress={() => setShowFullText(!showFullText)}>
                <Text style={styles.showMore}>
                  {showFullText ? "Show Less..." : "Show More..."}
                </Text>
              </TouchableOpacity>
            )}
            <View style={styles.widths}></View>
          </View>

          <View>
            <Text style={styles.subheading}>Events</Text>
            <Text style={styles.deadline}>{event?.allEvents}</Text>
            <View style={styles.widths}></View>
          </View>

          <View>
            <Text style={styles.subheading}>More Details</Text>

            <View style={styles.row}>
              <Text style={styles.moreText}>End Date</Text>
              <Text style={styles.deadline}>{event?.endDate}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.moreText}>certificate will provided?</Text>
              <Text style={styles.deadline}>{event?.certificates}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.moreText}>Last date for Registartion</Text>
              <Text style={styles.deadline}>{event?.deadlines}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.moreText}>Organization Website</Text>
              {event?.websites ? (
                <TouchableOpacity onPress={website}>
                  <Text style={styles.links}>View</Text>
                </TouchableOpacity>
              ) : (
                <Text style={styles.noLink}>No Link</Text>
              )}
            </View>

            <View style={styles.widths}></View>
          </View>

          <View>
            <Text style={styles.subheading}>Location</Text>
            <View style={styles.row}>
              <View style={styles.iconCont}>
                <Entypo name="location" style={styles.icons} />
              </View>
              <View>
                <Text style={styles.location}>{event?.locations}</Text>
                <TouchableOpacity onPress={mapLink}>
                  <Text style={styles.mapLink}>View map...</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.widths}></View>
          </View>

          <View>
            <Text style={styles.subheading}>Who can attend</Text>
            <View style={styles.rowArrange}>
              {event?.colleges?.split(",").map((college, index) => (
                <View key={index} style={styles.parContainer}>
                  <Text style={styles.collegeName}>{college.trim()}</Text>
                </View>
              ))}
            </View>
            <View style={styles.widths}></View>
          </View>

          <View>
            <Text style={styles.subheading}>Contact Details</Text>
            <Text style={styles.contact}>{event?.conOne}</Text>

            {event?.conTwo && (
              <View>
                <Text style={styles.contact}>{event?.conTwo}</Text>
                <Text style={styles.contact}>{event?.conThree}</Text>
              </View>
            )}
            <View style={[styles.widths, { marginTop: -10 }]}></View>
          </View>

          <View>
            <Text style={styles.subheading}>Contact by Email</Text>
            <TouchableOpacity onPress={email}>
              <Text style={styles.email}>{event?.emailOne}</Text>
            </TouchableOpacity>
            <View style={styles.widths}></View>
          </View>

          <View>
            <Text style={styles.subheading}>Organized By</Text>
            <View style={[styles.rows, { gap: 14, marginTop: 25 }]}>
              {/* Image Container */}
              <View style={styles.imageContainer}>
                <Image
                  source={require("./../../../assets/images/placeholder.jpg")}
                  style={styles.placeholder}
                />
              </View>

              {/* Organizer Details */}
              <View style={{ flex: 1 }}>
                <Text style={styles.insttitle} numberOfLines={2}>
                  {event?.organizer}
                </Text>

                {/* Address */}
                <View style={styles.addressContainer}>
                  <Text style={styles.address}>
                    {`${event?.address}, ${event?.city}, ${event?.state} - ${event?.pincode}`}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.widths}></View>
          </View>

          <View style={{ marginBottom: 50 }}></View>
        </View>
      </ScrollView>

      <View style={styles.bottonContainer}>
        <TouchableOpacity style={styles.registerButton} onPress={registration}>
          <Text style={styles.buttonText}>Register Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  imagePlacer: {
    width: "100%",
    aspectRatio: 4 / 5,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: "95%",
    aspectRatio: 4 / 5,
    borderRadius: 16,
    resizeMode: "contain",
  },
  textConatiner: {
    padding: 14,
  },
  dateAndTime: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    justifyContent: "space-between",
  },
  rowArrange: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginTop: 8,
  },
  cont: {
    paddingTop: 20,
    paddingHorizontal: 24,
  },
  widths: {
    borderBottomWidth: 1,
    borderColor: "#ddd",
    marginTop: 20,
  },
  title: {
    textTransform: "capitalize",
    fontSize: 30,
    fontFamily: "outfit-black",
  },
  subtext: {
    fontSize: 16,
    fontFamily: "outfit-regular",
    color: "#007fff",
  },
  icons: {
    fontSize: 22,
    color: "#007fff",
  },
  parContainer: {
    borderWidth: 1,
    padding: 14,
    borderRadius: 10,
    borderColor: "#007fff",
    backgroundColor: "#dcedff",
  },
  collegeName: {
    fontSize: 16,
    fontFamily: "outfit-regular",
  },
  email: {
    marginTop: 14,
    fontSize: 18,
    fontFamily: "outfit-regular",
    marginHorizontal: 30,
    color: "#007fff",
  },
  deadline: {
    marginTop: 8,
    fontFamily: "outfit-regular",
    fontSize: 18,
    marginHorizontal: 16,
  },
  location: {
    marginTop: 8,
    fontFamily: "outfit-regular",
    fontSize: 18,
    marginRight: 100,
    marginLeft: 20,
  },
  mapLink: {
    fontSize: 18,
    fontFamily: "outfit-medium",
    marginLeft: 20,
    marginTop: 5,
    color: "#007fff",
  },
  contact: {
    fontSize: 18,
    textTransform: "capitalize",
    paddingHorizontal: 20,
    marginTop: 10,
    fontFamily: "outfit-regular",
  },
  links: {
    marginTop: 3,
    fontSize: 15,
    marginHorizontal: 16,
    color: "#007fff",
  },
  date: {
    fontSize: 17,
    fontFamily: "outfit-regular",
  },
  iconCont: {
    borderWidth: 1,
    padding: 10,
    width: 45,
    borderRadius: 14,
    borderColor: "#ddd",
  },
  text: {
    fontSize: 19,
    fontFamily: "outfit-regular",
  },
  subheading: {
    marginTop: 20,
    fontSize: 20,
    fontFamily: "outfit-bold",
  },
  moreText: {
    marginTop: 10,
    fontSize: 18,
    fontFamily: "outfit-medium",
  },
  about: {
    marginTop: 6,
    fontFamily: "outfit-regular",
    fontSize: 17,
    lineHeight: 26,
  },
  showMore: {
    marginTop: 10,
    fontSize: 18,
    fontFamily: "outfit-medium",
    color: "#808080",
  },
  iconContainer: {
    padding: 7,
    borderRadius: 6,
    backgroundColor: "#007fff",
  },
  rows: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  imageContainer: {
    width: 90,
    height: 90,
    marginRight: 10,
    marginLeft: 10,
  },
  placeholder: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    borderRadius: 50,
  },
  insttitle: {
    fontSize: 16,
    fontFamily: "outfit-bold",
    flexShrink: 1,
    marginRight: 10,
    textAlign: "center",
  },
  addressContainer: {
    flexWrap: "wrap",
    flexDirection: "row",
    maxWidth: "100%",
  },
  address: {
    fontSize: 14,
    color: "#666",
  },
  subtitle: {
    marginTop: 80,
    fontSize: 16,
    fontFamily: "outfit-regular",
    marginBottom: 10,
  },
  address: {
    fontSize: 16,
    fontFamily: "outfit-regular",
    marginTop: 4,
    textAlign: "center",
  },
  extraContainer: {
    padding: 10,
  },
  rowmake: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  registerButton: {
    padding: 18,
    backgroundColor: "#007fff",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 18,
    fontFamily: "outfit-medium",
    color: "#fff",
  },
  bottonContainer: {
    position: "absolute",
    width: "100%",
    bottom: 0,
  },
});
